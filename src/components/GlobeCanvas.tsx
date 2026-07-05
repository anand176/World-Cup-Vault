import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import ThreeGlobe from 'three-globe';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { feature } from 'topojson-client';
import countries from 'world-atlas/countries-110m.json';
import type { GeometryCollection, Topology } from 'topojson-specification';
import type { WorldCupTournament } from '../data/worldCupSongs';

interface GlobeCanvasProps {
  tournaments: WorldCupTournament[];
  selectedYear: number;
  activeYears: Set<number>;
  onSelectYear: (year: number) => void;
}

interface CountryFeature {
  geometry: {
    coordinates: unknown;
  };
  properties?: {
    name?: string;
  };
}

interface CountryLabel {
  name: string;
  lat: number;
  lng: number;
}

const GLOBE_RADIUS = 100;
const DEFAULT_CAMERA_DISTANCE = 285;
const DEFAULT_CAMERA_ALTITUDE = DEFAULT_CAMERA_DISTANCE / GLOBE_RADIUS - 1;
const HOST_COUNTRIES_BY_YEAR: Record<number, string[]> = {
  1974: ['Germany'],
  1978: ['Argentina'],
  1982: ['Spain'],
  1986: ['Mexico'],
  1990: ['Italy'],
  1994: ['United States of America'],
  1998: ['France'],
  2002: ['South Korea', 'Japan'],
  2006: ['Germany'],
  2010: ['South Africa'],
  2014: ['Brazil'],
  2018: ['Russia'],
  2022: ['Qatar'],
  2026: ['Canada', 'Mexico', 'United States of America'],
};

function collectLngLats(value: unknown, points: Array<[number, number]>) {
  if (!Array.isArray(value)) return;

  if (typeof value[0] === 'number' && typeof value[1] === 'number') {
    points.push([value[0], value[1]]);
    return;
  }

  value.forEach((item) => collectLngLats(item, points));
}

function makeCountryLabel(feature: CountryFeature): CountryLabel | null {
  const name = feature.properties?.name;
  const points: Array<[number, number]> = [];

  if (!name) return null;

  collectLngLats(feature.geometry.coordinates, points);

  if (!points.length) return null;

  const totals = points.reduce(
    (sum, [lng, lat]) => ({
      lat: sum.lat + lat,
      lng: sum.lng + lng,
    }),
    { lat: 0, lng: 0 },
  );

  return {
    name,
    lat: totals.lat / points.length,
    lng: totals.lng / points.length,
  };
}

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function getHostCountries(year: number) {
  return HOST_COUNTRIES_BY_YEAR[year] ?? [];
}

function makeCountryColorAccessor(selectedYear: number) {
  const selectedCountries = new Set(getHostCountries(selectedYear));

  return (country: object) => {
    const name = (country as CountryFeature).properties?.name;

    if (name && selectedCountries.has(name)) {
      return 'rgba(250, 204, 21, 0.45)';
    }

    return 'rgba(0, 0, 0, 0)';
  };
}

function makeCountryStrokeAccessor(selectedYear: number) {
  const selectedCountries = new Set(getHostCountries(selectedYear));

  return (country: object) => {
    const name = (country as CountryFeature).properties?.name;

    return name && selectedCountries.has(name)
      ? 'rgba(250, 204, 21, 0.95)'
      : 'rgba(147, 197, 253, 0.25)';
  };
}

function makeMarker(tournament: WorldCupTournament, globe: ThreeGlobe) {
  const geometry = new THREE.SphereGeometry(1.6, 16, 16);
  const material = new THREE.MeshBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.85,
  });
  const marker = new THREE.Mesh(geometry, material);
  const markerPosition = globe.getCoords(
    tournament.coordinates.lat,
    tournament.coordinates.lng,
    0.035,
  );

  marker.position.set(markerPosition.x, markerPosition.y, markerPosition.z);
  marker.userData = { year: tournament.year };

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(4, 16, 16),
    new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.18,
    }),
  );
  marker.add(glow);

  return marker;
}

function updateMarker(marker: THREE.Object3D, selectedYear: number, activeYears: Set<number>) {
  const year = marker.userData.year;
  if (typeof year !== 'number') return;

  const isSelected = year === selectedYear;
  const isActive = activeYears.has(year);
  const markerMesh = marker as THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  const glowMesh = marker.children[0] as
    | THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>
    | undefined;

  const color = isSelected ? '#facc15' : '#38bdf8';
  markerMesh.material.color.set(color);
  markerMesh.material.opacity = isSelected ? 1 : isActive ? 0.85 : 0.25;
  marker.scale.setScalar(isSelected ? 1.8 : isActive ? 1.1 : 0.8);

  if (glowMesh) {
    glowMesh.material.color.set(color);
    glowMesh.material.opacity = isSelected ? 0.35 : isActive ? 0.18 : 0.05;
  }
}

export default function GlobeCanvas({
  tournaments,
  selectedYear,
  activeYears,
  onSelectYear,
}: GlobeCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const markerGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const globeRef = useRef<ThreeGlobe | null>(null);
  const focusAnimationRef = useRef<{
    start: THREE.Vector3;
    end: THREE.Vector3;
    progress: number;
  } | null>(null);
  const onSelectYearRef = useRef(onSelectYear);

  useEffect(() => {
    onSelectYearRef.current = onSelectYear;
  }, [onSelectYear]);

  useEffect(() => {
    const wrapper = wrapperRef.current;

    if (!wrapper) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const markerGroup = new THREE.Group();
    const rect = wrapper.getBoundingClientRect();
    const countryTopology = countries as unknown as Topology<{ countries: GeometryCollection }>;
    const countryFeatures = feature(
      countryTopology,
      countryTopology.objects.countries,
    ).features as CountryFeature[];
    const countryLabels = countryFeatures
      .map(makeCountryLabel)
      .filter((label): label is CountryLabel => Boolean(label));
    const globe = new ThreeGlobe({ animateIn: false })
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-night.jpg')
      .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
      .showAtmosphere(true)
      .atmosphereColor('#38bdf8')
      .atmosphereAltitude(0.22)
      .showGraticules(false)
      .polygonsData(countryFeatures)
      .polygonCapColor(makeCountryColorAccessor(selectedYear))
      .polygonSideColor(() => 'rgba(0, 0, 0, 0)')
      .polygonStrokeColor(makeCountryStrokeAccessor(selectedYear))
      .polygonAltitude(0.004)
      .labelsData(countryLabels)
      .labelLat('lat')
      .labelLng('lng')
      .labelText('name')
      .labelColor(() => 'rgba(255, 255, 255, 0.62)')
      .labelSize(0.42)
      .labelAltitude(0.018)
      .labelIncludeDot(false)
      .labelsTransitionDuration(0);

    camera.position.set(0, 0, DEFAULT_CAMERA_DISTANCE);
    cameraRef.current = camera;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(Math.max(320, rect.width), Math.max(320, rect.height));
    renderer.domElement.className = 'canvas-globe';
    wrapper.appendChild(renderer.domElement);

    scene.add(globe);
    globeRef.current = globe;
    scene.add(markerGroup);
    scene.add(new THREE.AmbientLight(0xffffff, 1.3));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
    keyLight.position.set(-140, 80, 180);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 22, 450);
    rimLight.position.set(120, -80, 120);
    scene.add(rimLight);

    const decorativeRings = [
      { radius: 132, tube: 0.5, opacity: 0.2, rotX: Math.PI / 2.25, rotY: 0.25, rotZ: 0 },
      { radius: 152, tube: 0.35, opacity: 0.12, rotX: Math.PI / 2.6, rotY: -0.35, rotZ: 0.4 },
    ].map(({ radius, tube, opacity, rotX, rotY, rotZ }) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 128),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity }),
      );
      ring.rotation.set(rotX, rotY, rotZ);
      scene.add(ring);
      return ring;
    });

    tournaments.forEach((tournament) => {
      markerGroup.add(makeMarker(tournament, globe));
    });
    markerGroupRef.current = markerGroup;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 190;
    controls.maxDistance = 380;
    controls.rotateSpeed = 0.55;
    controls.zoomSpeed = 0.65;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;
    controlsRef.current = controls;

    const resize = () => {
      const nextRect = wrapper.getBoundingClientRect();
      const width = Math.max(320, nextRect.width);
      const height = Math.max(320, nextRect.height);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const onClick = (event: MouseEvent) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const [match] = raycaster.intersectObjects(markerGroup.children, true);
      const marker = match?.object.parent instanceof THREE.Mesh ? match.object.parent : match?.object;

      if (marker && typeof marker.userData.year === 'number') {
        onSelectYearRef.current(marker.userData.year);
      }
    };

    let frameId = 0;
    const animate = () => {
      const focusAnimation = focusAnimationRef.current;

      if (focusAnimation) {
        focusAnimation.progress = Math.min(1, focusAnimation.progress + 0.035);
        camera.position.lerpVectors(
          focusAnimation.start,
          focusAnimation.end,
          easeOutCubic(focusAnimation.progress),
        );

        if (focusAnimation.progress >= 1) {
          focusAnimationRef.current = null;
        }
      }

      controls.update();
      markerGroup.children.forEach((marker) => {
        marker.quaternion.copy(camera.quaternion);
      });
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(wrapper);
    renderer.domElement.addEventListener('click', onClick);
    resize();
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      renderer.domElement.removeEventListener('click', onClick);
      observer.disconnect();
      controls.dispose();
      globe._destructor();
      decorativeRings.forEach((ring) => {
        ring.geometry.dispose();
        (ring.material as THREE.Material).dispose();
      });
      renderer.dispose();
      markerGroupRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      globeRef.current = null;
      focusAnimationRef.current = null;
      wrapper.replaceChildren();
    };
  }, [tournaments]);

  useEffect(() => {
    markerGroupRef.current?.children.forEach((marker) => {
      updateMarker(marker, selectedYear, activeYears);
    });
    globeRef.current
      ?.polygonCapColor(makeCountryColorAccessor(selectedYear))
      .polygonStrokeColor(makeCountryStrokeAccessor(selectedYear));
  }, [activeYears, selectedYear]);

  useEffect(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const globe = globeRef.current;
    const selectedTournament = tournaments.find((tournament) => tournament.year === selectedYear);

    if (!camera || !controls || !globe || !selectedTournament) return;

    const distance = Math.max(DEFAULT_CAMERA_DISTANCE, camera.position.length());
    const focusCoords = globe.getCoords(
      selectedTournament.coordinates.lat,
      selectedTournament.coordinates.lng,
      distance / GLOBE_RADIUS - 1 || DEFAULT_CAMERA_ALTITUDE,
    );
    const end = new THREE.Vector3(focusCoords.x, focusCoords.y, focusCoords.z);

    controls.autoRotate = false;
    focusAnimationRef.current = {
      start: camera.position.clone(),
      end,
      progress: 0,
    };
  }, [selectedYear, tournaments]);

  return (
    <div ref={wrapperRef} className="canvas-globe-stage" aria-label="Interactive 3D globe map" />
  );
}
