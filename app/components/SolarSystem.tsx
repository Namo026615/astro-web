"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

type Lang = "th" | "en";

interface LayerInfo {
  nameTh: string;
  nameEn: string;
  color: string;
  descTh: string;
  descEn: string;
}

interface MoonInfo {
  nameTh: string;
  nameEn: string;
  descTh: string;
  descEn: string;
}

interface PlanetInfo {
  id: string;
  nameTh: string;
  nameEn: string;
  color: number;
  hex: string;
  radius: number;
  distance: number;
  speed: number;
  hasRing?: boolean;
  distLabelTh: string;
  distLabelEn: string;
  tempTh: string;
  tempEn: string;
  descTh: string;
  descEn: string;
  layers: LayerInfo[];
  moons: MoonInfo[];
}

const PLANETS: PlanetInfo[] = [
  {
    id: "mercury",
    nameTh: "ดาวพุธ",
    nameEn: "Mercury",
    color: 0xa8a29e,
    hex: "#a8a29e",
    radius: 0.85,
    distance: 7,
    speed: 0.022,
    distLabelTh: "57.9 ล้าน กม.",
    distLabelEn: "57.9M km",
    tempTh: "-180°C ถึง 430°C",
    tempEn: "-180°C to 430°C",
    descTh: "ดาวเคราะห์ที่อยู่ใกล้ดวงอาทิตย์ที่สุดและเล็กที่สุด มีแกนเหล็กขนาดใหญ่มากเมื่อเทียบกับขนาดตัว",
    descEn: "Closest and smallest planet to the Sun, featuring an unusually large metallic core relative to its size.",
    layers: [
      {
        nameTh: "แกนกลางเหล็กนิกเกิล (Core)",
        nameEn: "Metallic Iron-Nickel Core",
        color: "#f97316",
        descTh: "กินพื้นที่มากถึงประมาณ 85% ของรัศมีดาวพุธ",
        descEn: "Makes up roughly 85% of Mercury's radius.",
      },
      {
        nameTh: "ชั้นแมนเทิลหินซิลิเกต (Mantle)",
        nameEn: "Silicate Mantle",
        color: "#b45309",
        descTh: "ชั้นหินหนืดและหินแข็งที่หุ้มแกนกลางไว้",
        descEn: "Rocky layer surrounding the metallic core.",
      },
      {
        nameTh: "เปลือกดาว (Crust)",
        nameEn: "Silicate Crust",
        color: "#a8a29e",
        descTh: "เปลือกนอกบางๆ เต็มไปด้วยหลุมอุกกาบาตและหน้าผาสูง",
        descEn: "Thin outer crust scarred by impact craters and lobate scarps.",
      },
    ],
    moons: [],
  },
  {
    id: "venus",
    nameTh: "ดาวศุกร์",
    nameEn: "Venus",
    color: 0xfbbf24,
    hex: "#fbbf24",
    radius: 1.25,
    distance: 10,
    speed: 0.016,
    distLabelTh: "108.2 ล้าน กม.",
    distLabelEn: "108.2M km",
    tempTh: "เฉลี่ย 465°C",
    tempEn: "Avg 465°C",
    descTh: "โครงสร้างคล้ายโลกแต่มีชั้นบรรยากาศคาร์บอนไดออกไซด์หนาแน่นและเมฆกรดซัลฟิวริกปกคลุม",
    descEn: "Earth-sized world wrapped in dense CO2 and sulfuric acid clouds with runaway greenhouse heat.",
    layers: [
      {
        nameTh: "แกนกลางโลหะ (Core)",
        nameEn: "Metallic Core",
        color: "#ef4444",
        descTh: "แกนกลางเหล็กและนิกเกิลขนาดใกล้เคียงกับโลก",
        descEn: "Iron-nickel core roughly comparable in scale to Earth's.",
      },
      {
        nameTh: "ชั้นแมนเทิลหิน (Mantle)",
        nameEn: "Rocky Mantle",
        color: "#d97706",
        descTh: "ชั้นหินร้อนที่ขับเคลื่อนกิจกรรมภูเขาไฟบนพื้นผิว",
        descEn: "Hot silicate mantle driving extensive volcanism.",
      },
      {
        nameTh: "บรรยากาศหนาแน่น & เปลือกดาว",
        nameEn: "Dense Atmosphere & Crust",
        color: "#fde047",
        descTh: "ความดันบรรยากาศสูงกว่าโลกประมาณ 90 เท่า",
        descEn: "Surface pressure is roughly 90 times that of Earth.",
      },
    ],
    moons: [],
  },
  {
    id: "earth",
    nameTh: "โลก",
    nameEn: "Earth",
    color: 0x38bdf8,
    hex: "#38bdf8",
    radius: 1.35,
    distance: 14,
    speed: 0.012,
    distLabelTh: "149.6 ล้าน กม. (1 AU)",
    distLabelEn: "149.6M km (1 AU)",
    tempTh: "เฉลี่ย 15°C",
    tempEn: "Avg 15°C",
    descTh: "ดาวเคราะห์บ้านเกิด มีแกนชั้นในของแข็ง แกนชั้นนอกเหลวที่สร้างสนามแม่เหล็ก และดวงจันทร์บริวาร 1 ดวง",
    descEn: "Our home world with a solid inner core, liquid outer core generating a magnetic field, and one major moon.",
    layers: [
      {
        nameTh: "แกนชั้นใน (Inner Core)",
        nameEn: "Solid Inner Core",
        color: "#fef08a",
        descTh: "เหล็กและนิกเกิลสถานะของแข็งภายใต้ความดันมหาศาล",
        descEn: "Dense solid iron-nickel sphere at the center.",
      },
      {
        nameTh: "แกนชั้นนอก (Outer Core)",
        nameEn: "Liquid Outer Core",
        color: "#f97316",
        descTh: "โลหะเหลวที่หมุนวนทำให้เกิดสนามแม่เหล็กโลก",
        descEn: "Convecting liquid metal generating Earth's magnetosphere.",
      },
      {
        nameTh: "ชั้นแมนเทิล (Mantle)",
        nameEn: "Silicate Mantle",
        color: "#dc2626",
        descTh: "ชั้นหินร้อนหนากว่า 2,900 กม. ที่ทำให้แผ่นเปลือกโลกเคลื่อนที่",
        descEn: "~2,900 km thick convective rock layer driving plate tectonics.",
      },
      {
        nameTh: "เปลือกโลก & มหาสมุทร (Crust & Oceans)",
        nameEn: "Crust & Hydrosphere",
        color: "#38bdf8",
        descTh: "เปลือกทวีป เปลือกมหาสมุทร และน้ำปกคลุมกว่า 71%",
        descEn: "Continental/oceanic crust with liquid water covering ~71%.",
      },
    ],
    moons: [
      {
        nameTh: "ดวงจันทร์ (The Moon)",
        nameEn: "The Moon",
        descTh: "บริวารดวงเดียวของโลก มีบทบาทสำคัญต่อน้ำขึ้นน้ำลงและเสถียรภาพการเอียงของแกนโลก",
        descEn: "Earth's sole natural satellite, driving ocean tides and stabilizing axial tilt.",
      },
    ],
  },
  {
    id: "mars",
    nameTh: "ดาวอังคาร",
    nameEn: "Mars",
    color: 0xf87171,
    hex: "#f87171",
    radius: 1.05,
    distance: 18,
    speed: 0.0095,
    distLabelTh: "227.9 ล้าน กม.",
    distLabelEn: "227.9M km",
    tempTh: "เฉลี่ย -65°C",
    tempEn: "Avg -65°C",
    descTh: "ดาวเคราะห์สีแดง มีแกนกลางที่อาจยังมีส่วนที่เป็นของเหลวบางส่วน และมีดวงจันทร์บริวารขนาดเล็ก 2 ดวง",
    descEn: "The Red Planet with a partially liquid core and two small irregular moons.",
    layers: [
      {
        nameTh: "แกนกลาง (Core)",
        nameEn: "Iron-Nickel-Sulfur Core",
        color: "#fb923c",
        descTh: "มีส่วนประกอบของกำมะถัน ออกซิเจน และคาร์บอนปนอยู่",
        descEn: "Enriched with lighter elements like sulfur, oxygen, and carbon.",
      },
      {
        nameTh: "ชั้นแมนเทิล (Mantle)",
        nameEn: "Silicate Mantle",
        color: "#b91c1c",
        descTh: "ชั้นหินซิลิเกตหนา ซึ่งเป็นต้นกำเนิดภูเขาไฟขนาดยักษ์",
        descEn: "Thick rocky mantle that fed massive shield volcanoes.",
      },
      {
        nameTh: "เปลือกดาว (Crust)",
        nameEn: "Basaltic Crust",
        color: "#f87171",
        descTh: "เปลือกดาวหนาเฉลี่ยราว 50 กม. อุดมด้วยออกไซด์ของเหล็ก",
        descEn: "Iron-oxide-rich crust averaging ~50 km in thickness.",
      },
    ],
    moons: [
      {
        nameTh: "โฟบอส (Phobos)",
        nameEn: "Phobos",
        descTh: "ดวงจันทร์ดวงใหญ่กว่าของดาวอังคาร โคจรใกล้พื้นผิวดาวอังคารมากที่สุดในบรรดาดวงจันทร์ของระบบสุริยะ",
        descEn: "Larger moon of Mars, orbiting closer to its planet than any other moon in the Solar System.",
      },
      {
        nameTh: "ดีมอส (Deimos)",
        nameEn: "Deimos",
        descTh: "ดวงจันทร์ดวงเล็กกว่าและอยู่ไกลออกไป มีพื้นผิวเรียบเนียนกว่าโฟบอส",
        descEn: "Smaller, outer moon of Mars with a smoother, crater-filled surface.",
      },
    ],
  },
  {
    id: "jupiter",
    nameTh: "ดาวพฤหัสบดี",
    nameEn: "Jupiter",
    color: 0xfdba74,
    hex: "#fdba74",
    radius: 2.4,
    distance: 24,
    speed: 0.006,
    distLabelTh: "778.5 ล้าน กม.",
    distLabelEn: "778.5M km",
    tempTh: "เฉลี่ย -110°C",
    tempEn: "Avg -110°C",
    descTh: "ดาวเคราะห์แก๊สยักษ์ ไม่มีพื้นผิวแข็งด้านนอก ด้านในมีไฮโดรเจนโลหะเหลว และมีดวงจันทร์บริวารขนาดใหญ่ 4 ดวง (กาลิเลียน)",
    descEn: "Gas giant with no solid surface, liquid metallic hydrogen interior, and four large Galilean moons.",
    layers: [
      {
        nameTh: "แกนกลางหนาแน่น (Dense Core)",
        nameEn: "Dilute / Dense Core",
        color: "#f59e0b",
        descTh: "แกนกลางที่ผสมผสานระหว่างหิน น้ำแข็ง และโลหะภายใต้ความดันสูงมาก",
        descEn: "High-pressure core of rock, ices, and heavy elements.",
      },
      {
        nameTh: "ไฮโดรเจนโลหะเหลว (Liquid Metallic Hydrogen)",
        nameEn: "Liquid Metallic Hydrogen",
        color: "#38bdf8",
        descTh: "ไฮโดรเจนถูกบีบอัดจนนำไฟฟ้าได้ สร้างสนามแม่เหล็กมหาศาล",
        descEn: "Electrically conductive hydrogen layer generating a vast magnetic field.",
      },
      {
        nameTh: "ชั้นบรรยากาศไฮโดรเจนและฮีเลียม (H2 & He Envelope)",
        nameEn: "Molecular Hydrogen & Cloud Bands",
        color: "#fdba74",
        descTh: "แถบเมฆและพายุหมุนอย่างจุดแดงใหญ่ (Great Red Spot)",
        descEn: "Zonal cloud belts and giant vortices like the Great Red Spot.",
      },
    ],
    moons: [
      {
        nameTh: "ไอโอ (Io)",
        nameEn: "Io",
        descTh: "วัตถุที่มีภูเขาไฟปะทุรุนแรงที่สุดในระบบสุริยะจากแรงไทดัลของดาวพฤหัสบดี",
        descEn: "Most volcanically active body in the Solar System due to tidal heating.",
      },
      {
        nameTh: "ยูโรปา (Europa)",
        nameEn: "Europa",
        descTh: "มีเปลือกน้ำแข็งและคาดว่ามีมหาสมุทรน้ำเค็มอยู่ใต้น้ำแข็ง เป็นเป้าหมายสำคัญในการหาสิ่งมีชีวิต",
        descEn: "Icy crust hiding a global subsurface saltwater ocean.",
      },
      {
        nameTh: "แกนีมีด (Ganymede)",
        nameEn: "Ganymede",
        descTh: "ดวงจันทร์ที่ใหญ่ที่สุดในระบบสุริยะ (ใหญ่กว่าดาวพุธ) และเป็นดวงจันทร์เดียวที่มีสนามแม่เหล็กของตัวเอง",
        descEn: "Largest moon in the Solar System—bigger than Mercury—with its own magnetic field.",
      },
      {
        nameTh: "คัลลิสโต (Callisto)",
        nameEn: "Callisto",
        descTh: "ดวงจันทร์ชั้นนอกที่มีพื้นผิวเก่าแก่เต็มไปด้วยหลุมอุกกาบาตน้ำแข็งและหิน",
        descEn: "Ancient, heavily cratered outer Galilean moon made of rock and ice.",
      },
    ],
  },
  {
    id: "saturn",
    nameTh: "ดาวเสาร์",
    nameEn: "Saturn",
    color: 0xfde047,
    hex: "#fde047",
    radius: 2.0,
    distance: 31,
    speed: 0.0045,
    hasRing: true,
    distLabelTh: "1.43 พันล้าน กม.",
    distLabelEn: "1.43B km",
    tempTh: "เฉลี่ย -140°C",
    tempEn: "Avg -140°C",
    descTh: "ดาวเคราะห์แก๊สยักษ์ที่มีความหนาแน่นต่ำกว่าน้ำ โดดเด่นด้วยวงแหวนน้ำแข็งและดวงจันทร์ไททันที่มีชั้นบรรยากาศหนาแน่น",
    descEn: "Gas giant less dense than water, famous for icy rings and moon Titan with a thick atmosphere.",
    layers: [
      {
        nameTh: "แกนกลางหินและน้ำแข็ง (Rocky-Icy Core)",
        nameEn: "Core of Rock, Ice & Metals",
        color: "#ea580c",
        descTh: "แกนกลางร้อนหนาแน่นใจกลางดาวเสาร์",
        descEn: "Dense, hot interior core beneath fluid envelopes.",
      },
      {
        nameTh: "ชั้นไฮโดรเจนโลหะเหลว (Liquid Metallic Hydrogen)",
        nameEn: "Liquid Metallic Hydrogen",
        color: "#eab308",
        descTh: "ชั้นตัวนำที่สร้างสนามแม่เหล็กของดาวเสาร์",
        descEn: "Conductive fluid layer powering Saturn's magnetic field.",
      },
      {
        nameTh: "ชั้นบรรยากาศก๊าซ & วงแหวน (Gas Envelope & Rings)",
        nameEn: "Gas Envelope & Ring System",
        color: "#fef08a",
        descTh: "ประกอบด้วยไฮโดรเจน ฮีเลียม และระบบวงแหวนน้ำแข็งขนาดใหญ่",
        descEn: "Hydrogen/helium atmosphere surrounded by prominent icy rings.",
      },
    ],
    moons: [
      {
        nameTh: "ไททัน (Titan)",
        nameEn: "Titan",
        descTh: "ดวงจันทร์ที่ใหญ่ที่สุดของดาวเสาร์ มีชั้นบรรยากาศหนาและมีทะเลสาบมีเทนเหลวบนพื้นผิว",
        descEn: "Saturn's largest moon with a dense atmosphere and liquid methane lakes.",
      },
      {
        nameTh: "เอนเซลาดัส (Enceladus)",
        nameEn: "Enceladus",
        descTh: "ดวงจันทร์น้ำแข็งที่พ่นไอน้ำและเกล็ดน้ำแข็งพุ่งออกมาจากขั้วใต้ มีมหาสมุทรใต้น้ำแข็ง",
        descEn: "Icy moon venting water plumes from south polar fractures above a subsurface ocean.",
      },
    ],
  },
  {
    id: "uranus",
    nameTh: "ดาวยูเรนัส",
    nameEn: "Uranus",
    color: 0x67e8f9,
    hex: "#67e8f9",
    radius: 1.55,
    distance: 37,
    speed: 0.003,
    distLabelTh: "2.87 พันล้าน กม.",
    distLabelEn: "2.87B km",
    tempTh: "เฉลี่ย -195°C",
    tempEn: "Avg -195°C",
    descTh: "ดาวเคราะห์น้ำแข็งยักษ์ ภายในส่วนใหญ่เป็นของเหลวร้อนหนาแน่นของน้ำ แอมโมเนีย และมีเทน",
    descEn: "Ice giant composed largely of a hot, dense fluid of water, ammonia, and methane ices.",
    layers: [
      {
        nameTh: "แกนกลางหินขนาดเล็ก (Small Rocky Core)",
        nameEn: "Small Silicate Core",
        color: "#94a3b8",
        descTh: "แกนกลางหินขนาดไม่ใหญ่มากอยู่ใจกลางดาว",
        descEn: "Relatively small rocky core at the center.",
      },
      {
        nameTh: "ชั้นน้ำแข็งร้อนหนาแน่น (Hot Dense Icy Mantle)",
        nameEn: "Water-Ammonia-Methane Fluid",
        color: "#06b6d4",
        descTh: "ชั้นของเหลวร้อนของน้ำ แอมโมเนีย และมีเทนที่กินสัดส่วนส่วนใหญ่ของดาว",
        descEn: "Makes up most of the planet's mass as a hot, high-pressure fluid.",
      },
      {
        nameTh: "บรรยากาศไฮโดรเจน ฮีเลียม และมีเทน (Atmosphere)",
        nameEn: "H2 / He / Methane Atmosphere",
        color: "#a5f3fc",
        descTh: "ก๊าซมีเทนดูดซับแสงสีแดงทำให้ดาวดูเป็นสีฟ้าอมเขียว",
        descEn: "Methane absorbs red light, giving Uranus its cyan color.",
      },
    ],
    moons: [
      {
        nameTh: "ไททาเนีย (Titania)",
        nameEn: "Titania",
        descTh: "ดวงจันทร์ดวงใหญ่ที่สุดของดาวยูเรนัส มีหุบเหวและหน้าผาน้ำแข็งขนาดใหญ่",
        descEn: "Largest moon of Uranus, marked by canyons and ice cliffs.",
      },
      {
        nameTh: "มิแรนดา (Miranda)",
        nameEn: "Miranda",
        descTh: "มีภูมิประเทศแปลกตาและหน้าผาเวโรนา รูเปส ที่สูงชันมาก",
        descEn: "Features patchwork terrain and Verona Rupes, among the tallest known cliffs.",
      },
    ],
  },
  {
    id: "neptune",
    nameTh: "ดาวเนปจูน",
    nameEn: "Neptune",
    color: 0x60a5fa,
    hex: "#60a5fa",
    radius: 1.5,
    distance: 42,
    speed: 0.0022,
    distLabelTh: "4.50 พันล้าน กม.",
    distLabelEn: "4.50B km",
    tempTh: "เฉลี่ย -200°C",
    tempEn: "Avg -200°C",
    descTh: "ดาวเคราะห์น้ำแข็งยักษ์ชั้นนอกสุด มีโครงสร้างคล้ายดาวยูเรนัสและมีดวงจันทร์ไทรทันที่โคจรย้อนทาง",
    descEn: "Outermost ice giant with a fluid icy mantle and retrograde moon Triton.",
    layers: [
      {
        nameTh: "แกนกลางหินและโลหะ (Rocky-Metallic Core)",
        nameEn: "Rock & Metal Core",
        color: "#64748b",
        descTh: "แกนกลางหนาแน่นมวลใกล้เคียงโลก",
        descEn: "Dense core roughly comparable in mass to Earth.",
      },
      {
        nameTh: "ชั้นน้ำแข็งร้อนหนาแน่น (Hot Dense Icy Mantle)",
        nameEn: "Icy Fluid Mantle",
        color: "#2563eb",
        descTh: "ชั้นน้ำ แอมโมเนีย และมีเทนภายใต้ความดันสูง",
        descEn: "High-pressure mantle of water, ammonia, and methane compounds.",
      },
      {
        nameTh: "บรรยากาศสีน้ำเงินเข้ม (Deep Blue Atmosphere)",
        nameEn: "Methane-Tinted Atmosphere",
        color: "#60a5fa",
        descTh: "มีพายุและกระแสลมรุนแรงที่สุดในระบบสุริยะ",
        descEn: "Home to the fastest planetary winds in the Solar System.",
      },
    ],
    moons: [
      {
        nameTh: "ไทรทัน (Triton)",
        nameEn: "Triton",
        descTh: "ดวงจันทร์ที่ใหญ่ที่สุดของดาวเนปจูน โคจรรอบดาวในทิศทางย้อนกลับ แสดงว่าอาจเป็นวัตถุจากแถบไคเปอร์ที่ถูกจับไว้",
        descEn: "Largest moon of Neptune with a retrograde orbit, likely a captured Kuiper Belt object.",
      },
    ],
  },
];

export default function SolarSystem({ lang }: { lang: Lang }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef<boolean>(false);
  const cutawayRef = useRef<boolean>(false);
  const selectedIdRef = useRef<string>("saturn");

  const [selectedId, setSelectedId] = useState<string>("saturn");
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isCutaway, setIsCutaway] = useState<boolean>(false);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    cutawayRef.current = isCutaway;
  }, [isCutaway]);

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030614);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 38, 62);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3;
    controls.maxDistance = 135;

    // Starfield
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1800;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      starPos[i] = (Math.random() - 0.5) * 420;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.55 })
    );
    scene.add(stars);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const sunLight = new THREE.PointLight(0xfff3c4, 3.2, 240);
    scene.add(sunLight);

    // Sun
    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(3.5, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    scene.add(sunMesh);

    const glowMesh = new THREE.Mesh(
      new THREE.SphereGeometry(4.3, 32, 32),
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.2,
      })
    );
    scene.add(glowMesh);

    interface PlanetRig {
      group: THREE.Group;
      outerShell: THREE.Mesh;
      mantleShell: THREE.Mesh;
      coreMesh: THREE.Mesh;
      data: PlanetInfo;
      angle: number;
      moonMeshes: { mesh: THREE.Mesh; orbitRadius: number; speed: number; angle: number }[];
    }

    const rigs: PlanetRig[] = [];

    PLANETS.forEach((p, idx) => {
      // Orbit ring
      const orbitMesh = new THREE.Mesh(
        new THREE.RingGeometry(p.distance - 0.07, p.distance + 0.07, 96),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.14,
        })
      );
      orbitMesh.rotation.x = Math.PI / 2;
      scene.add(orbitMesh);

      const group = new THREE.Group();

      // Core (innermost)
      const coreMesh = new THREE.Mesh(
        new THREE.SphereGeometry(p.radius * 0.36, 24, 24),
        new THREE.MeshStandardMaterial({
          color: 0xfacc15,
          emissive: 0xf97316,
          emissiveIntensity: 0.45,
          roughness: 0.4,
        })
      );
      group.add(coreMesh);

      // Mantle (middle layer)
      const mantleMesh = new THREE.Mesh(
        new THREE.SphereGeometry(p.radius * 0.72, 28, 28),
        new THREE.MeshStandardMaterial({
          color: 0xea580c,
          roughness: 0.6,
        })
      );
      group.add(mantleMesh);

      // Outer shell (cutaway 270 deg in cutaway mode so interior is visible!)
      const outerShell = new THREE.Mesh(
        new THREE.SphereGeometry(p.radius, 32, 32),
        new THREE.MeshStandardMaterial({
          color: p.color,
          roughness: 0.65,
          metalness: 0.1,
          transparent: true,
          opacity: 1,
        })
      );
      group.add(outerShell);

      if (p.hasRing) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(p.radius * 1.35, p.radius * 2.15, 64),
          new THREE.MeshBasicMaterial({
            color: 0xfef08a,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.65,
          })
        );
        ring.rotation.x = Math.PI / 2.4;
        group.add(ring);
      }

      // Moons around planet
      const moonMeshes: { mesh: THREE.Mesh; orbitRadius: number; speed: number; angle: number }[] = [];
      p.moons.forEach((m, mIdx) => {
        const mRadius = Math.max(0.18, p.radius * 0.16);
        const mDist = p.radius * (p.hasRing ? 2.55 : 1.75) + mIdx * 0.55;
        const mMesh = new THREE.Mesh(
          new THREE.SphereGeometry(mRadius, 16, 16),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 })
        );
        group.add(mMesh);
        moonMeshes.push({
          mesh: mMesh,
          orbitRadius: mDist,
          speed: 0.03 + mIdx * 0.012,
          angle: mIdx * 1.9,
        });
      });

      scene.add(group);
      rigs.push({
        group,
        outerShell,
        mantleShell: mantleMesh,
        coreMesh,
        data: p,
        angle: idx * 0.85,
        moonMeshes,
      });
    });

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      sunMesh.rotation.y += 0.003;

      rigs.forEach((rig) => {
        if (!pausedRef.current) {
          rig.angle += rig.data.speed;
        }
        const px = Math.cos(rig.angle) * rig.data.distance;
        const pz = Math.sin(rig.angle) * rig.data.distance;
        rig.group.position.set(px, 0, pz);
        rig.group.rotation.y += 0.012;

        // Cutaway effect for selected planet
        const isTargetCutaway =
          cutawayRef.current && rig.data.id === selectedIdRef.current;
        const shellMat = rig.outerShell.material as THREE.MeshStandardMaterial;
        const mantleMat = rig.mantleShell.material as THREE.MeshStandardMaterial;

        if (isTargetCutaway) {
          shellMat.opacity = 0.25;
          mantleMat.transparent = true;
          mantleMat.opacity = 0.72;
        } else {
          shellMat.opacity = 1;
          mantleMat.transparent = false;
          mantleMat.opacity = 1;
        }

        // Orbit moons around planet
        rig.moonMeshes.forEach((m) => {
          m.angle += m.speed;
          m.mesh.position.set(
            Math.cos(m.angle) * m.orbitRadius,
            0,
            Math.sin(m.angle) * m.orbitRadius
          );
        });
      });

      // Focus camera smoothly on selected planet when in cutaway mode
      const activeRig = rigs.find((r) => r.data.id === selectedIdRef.current);
      if (cutawayRef.current && activeRig) {
        controls.target.lerp(activeRig.group.position, 0.08);
      } else {
        controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.06);
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const selected = PLANETS.find((p) => p.id === selectedId) || PLANETS[2];

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/75 p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-white">
            {lang === "th"
              ? "ระบบสุริยะ 3 มิติ + ผ่าโครงสร้างภายใน & ดวงจันทร์บริวาร"
              : "3D Solar System + Cutaway Interior & Moons"}
          </h2>
          <p className="text-sm text-slate-400">
            {lang === "th"
              ? "ลากเมาส์หมุน 360° • เลื่อนลูกกลิ้งซูม • กดปุ่ม 'ผ่าดูข้างใน' เพื่อส่องชั้นโครงสร้างของดาวที่เลือก"
              : "Drag to rotate 360° • Scroll to zoom • Toggle 'Cutaway View' to inspect internal layers of the selected planet."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setIsCutaway((c) => !c)}
            className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition ${
              isCutaway
                ? "bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/25"
                : "border border-amber-400/40 bg-amber-400/10 text-amber-200 hover:bg-amber-400/20"
            }`}
          >
            {isCutaway
              ? lang === "th"
                ? "✦ กำลังผ่าดูข้างใน (กลับมุมรวม)"
                : "✦ Cutaway Active (Reset View)"
              : lang === "th"
              ? "🔪 ผ่าดูข้างในดาวนี้"
              : "🔪 Cutaway Interior"}
          </button>

          <button
            onClick={() => setIsPaused((p) => !p)}
            className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15"
          >
            {isPaused
              ? lang === "th"
                ? "▶ เล่นต่อ"
                : "▶ Resume"
              : lang === "th"
              ? "⏸ หยุดชั่วคราว"
              : "⏸ Pause"}
          </button>
        </div>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
        {/* 3D Canvas */}
        <div
          ref={mountRef}
          className="h-[520px] w-full overflow-hidden rounded-xl border border-white/10 lg:col-span-2"
        />

        {/* Planet Info + Layers + Moons */}
        <div className="space-y-4 rounded-xl border border-white/10 bg-slate-950/85 p-5">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {lang === "th" ? "เลือกดาวเคราะห์" : "Select Planet"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PLANETS.map((planet) => (
                <button
                  key={planet.id}
                  onClick={() => setSelectedId(planet.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    selectedId === planet.id
                      ? "bg-indigo-500 text-white"
                      : "bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {lang === "th" ? planet.nameTh : planet.nameEn}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex items-center gap-2.5">
              <span
                style={{ backgroundColor: selected.hex }}
                className="inline-block h-4 w-4 rounded-full"
              />
              <h3 className="text-2xl font-bold text-white">
                {lang === "th" ? selected.nameTh : selected.nameEn}
              </h3>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg border border-white/10 bg-white/5 p-2.5 text-xs">
              <div>
                <p className="text-slate-400">
                  {lang === "th" ? "ระยะจากดวงอาทิตย์" : "Distance"}
                </p>
                <p className="mt-0.5 font-semibold text-indigo-300">
                  {lang === "th" ? selected.distLabelTh : selected.distLabelEn}
                </p>
              </div>
              <div>
                <p className="text-slate-400">
                  {lang === "th" ? "อุณหภูมิ" : "Temperature"}
                </p>
                <p className="mt-0.5 font-semibold text-amber-300">
                  {lang === "th" ? selected.tempTh : selected.tempEn}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {lang === "th" ? selected.descTh : selected.descEn}
            </p>
          </div>

          {/* Internal Layers */}
          <div className="border-t border-white/10 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {lang === "th" ? "โครงสร้างชั้นภายใน" : "Internal Structure"}
            </h4>
            <div className="mt-2.5 space-y-2">
              {selected.layers.map((layer) => (
                <div
                  key={layer.nameEn}
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: layer.color }}
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                    />
                    <p className="text-xs font-semibold text-white">
                      {lang === "th" ? layer.nameTh : layer.nameEn}
                    </p>
                  </div>
                  <p className="mt-1 pl-4.5 text-[11px] leading-relaxed text-slate-400">
                    {lang === "th" ? layer.descTh : layer.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Moons */}
          <div className="border-t border-white/10 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
              {lang === "th" ? "ดวงจันทร์บริวารเด่น" : "Notable Moons"}
            </h4>
            {selected.moons.length === 0 ? (
              <p className="mt-1.5 text-xs text-slate-400">
                {lang === "th"
                  ? "ไม่มีดวงจันทร์บริวาร"
                  : "No natural moons."}
              </p>
            ) : (
              <div className="mt-2 space-y-2">
                {selected.moons.map((moon) => (
                  <div
                    key={moon.nameEn}
                    className="rounded-lg border border-sky-400/15 bg-sky-500/5 p-2.5"
                  >
                    <p className="text-xs font-bold text-sky-200">
                      ☾ {lang === "th" ? moon.nameTh : moon.nameEn}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                      {lang === "th" ? moon.descTh : moon.descEn}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}