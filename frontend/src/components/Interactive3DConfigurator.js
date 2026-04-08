import React, { useState, useRef, useEffect } from 'react';
import { X, RotateCw, Eye, EyeOff, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

function Interactive3DConfigurator({ buildConfig, isOpen, onClose }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const ovenGroupRef = useRef(null);
  const [showInterior, setShowInterior] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const mouseDown = useRef(false);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xF5F5F5);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, 800 / 600, 0.1, 1000);
    camera.position.set(10, 5, 10);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      antialias: true 
    });
    renderer.setSize(800, 600);
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.8);
    keyLight.position.set(10, 10, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
    fillLight.position.set(-10, 5, -5);
    scene.add(fillLight);

    // Create oven
    createOven(scene, buildConfig, showInterior);

    // Animation loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      if (autoRotate && ovenGroupRef.current) {
        ovenGroupRef.current.rotation.y += 0.005;
      }
      
      renderer.render(scene, camera);
    };
    animate();

    // Mouse controls
    const handleMouseDown = (e) => {
      mouseDown.current = true;
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!mouseDown.current || !ovenGroupRef.current) return;
      
      const deltaX = e.clientX - mousePos.current.x;
      const deltaY = e.clientY - mousePos.current.y;
      
      ovenGroupRef.current.rotation.y += deltaX * 0.01;
      ovenGroupRef.current.rotation.x += deltaY * 0.01;
      
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      mouseDown.current = false;
    };

    canvasRef.current.addEventListener('mousedown', handleMouseDown);
    canvasRef.current.addEventListener('mousemove', handleMouseMove);
    canvasRef.current.addEventListener('mouseup', handleMouseUp);

    return () => {
      cancelAnimationFrame(animationId);
      renderer.dispose();
      if (canvasRef.current) {
        canvasRef.current.removeEventListener('mousedown', handleMouseDown);
        canvasRef.current.removeEventListener('mousemove', handleMouseMove);
        canvasRef.current.removeEventListener('mouseup', handleMouseUp);
      }
    };
  }, [isOpen, buildConfig, showInterior, autoRotate]);

  const createOven = (scene, config, showInside) => {
    // Clear previous oven
    if (ovenGroupRef.current) {
      scene.remove(ovenGroupRef.current);
    }

    const group = new THREE.Group();
    ovenGroupRef.current = group;

    const length = parseFloat(config.length) || 10;
    const width = parseFloat(config.width) || 8;
    const height = parseFloat(config.height) || 6;

    // Scale factor (1 foot = 0.6 units for better viewing)
    const scale = 0.6;
    const l = length * scale;
    const w = width * scale;
    const h = height * scale;

    // Brushed steel material
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: 0xC0C0C0,
      metalness: 0.9,
      roughness: 0.3
    });

    // Orange frame material
    const orangeMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF6600,
      metalness: 0.8,
      roughness: 0.2
    });

    // Main oven body (brushed steel)
    const bodyGeometry = new THREE.BoxGeometry(l, h, w);
    const bodyMaterial = showInside 
      ? new THREE.MeshStandardMaterial({ 
          color: 0xC0C0C0, 
          metalness: 0.9, 
          roughness: 0.3,
          transparent: true,
          opacity: 0.3,
          side: THREE.DoubleSide
        })
      : steelMaterial;
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    group.add(body);

    // Left plenum with orange honeycomb vents
    const plenumWidth = 0.3;
    const leftPlenum = new THREE.Mesh(
      new THREE.BoxGeometry(plenumWidth, h, w),
      steelMaterial
    );
    leftPlenum.position.set(-l/2 - plenumWidth/2, 0, 0);
    group.add(leftPlenum);

    // Orange vent rings on left plenum
    const ventGeometry = new THREE.TorusGeometry(0.15, 0.02, 8, 16);
    for (let i = 0; i < 30; i++) {
      const row = Math.floor(i / 6);
      const col = i % 6;
      const y = (row - 2.5) * 0.8;
      const z = (col - 2.5) * 0.8;
      
      const vent = new THREE.Mesh(ventGeometry, orangeMaterial);
      vent.position.set(-l/2 - plenumWidth, y, z);
      vent.rotation.y = Math.PI / 2;
      group.add(vent);
    }

    // Right plenum (mirror)
    const rightPlenum = leftPlenum.clone();
    rightPlenum.position.set(l/2 + plenumWidth/2, 0, 0);
    group.add(rightPlenum);

    // Orange vents on right
    for (let i = 0; i < 30; i++) {
      const row = Math.floor(i / 6);
      const col = i % 6;
      const y = (row - 2.5) * 0.8;
      const z = (col - 2.5) * 0.8;
      
      const vent = new THREE.Mesh(ventGeometry, orangeMaterial);
      vent.position.set(l/2 + plenumWidth, y, z);
      vent.rotation.y = Math.PI / 2;
      group.add(vent);
    }

    // Doors with orange frames
    if (config.doorConfig === 'double' || !config.doorConfig) {
      // Front door with orange frame
      const doorFrameGeometry = new THREE.BoxGeometry(l * 0.95, h * 0.9, 0.15);
      const frontDoorFrame = new THREE.Mesh(doorFrameGeometry, orangeMaterial);
      frontDoorFrame.position.set(0, 0, w/2 + 0.1);
      group.add(frontDoorFrame);

      const doorGeometry = new THREE.BoxGeometry(l * 0.88, h * 0.83, 0.08);
      const frontDoor = new THREE.Mesh(doorGeometry, steelMaterial);
      frontDoor.position.set(0, 0, w/2 + 0.15);
      group.add(frontDoor);

      // Back door
      const backDoorFrame = frontDoorFrame.clone();
      backDoorFrame.position.set(0, 0, -w/2 - 0.1);
      group.add(backDoorFrame);

      const backDoor = frontDoor.clone();
      backDoor.position.set(0, 0, -w/2 - 0.15);
      group.add(backDoor);
    } else {
      // Single door (front only)
      const doorFrameGeometry = new THREE.BoxGeometry(l * 0.95, h * 0.9, 0.15);
      const frontDoorFrame = new THREE.Mesh(doorFrameGeometry, orangeMaterial);
      frontDoorFrame.position.set(0, 0, w/2 + 0.1);
      group.add(frontDoorFrame);

      const doorGeometry = new THREE.BoxGeometry(l * 0.88, h * 0.83, 0.08);
      const frontDoor = new THREE.Mesh(doorGeometry, steelMaterial);
      frontDoor.position.set(0, 0, w/2 + 0.15);
      group.add(frontDoor);
    }

    // Burner tower (top or side)
    if (config.burnerPosition === 'top' || !config.burnerPosition) {
      // Top mounted
      const towerGeometry = new THREE.BoxGeometry(1.2, 1.5, 1.2);
      const tower = new THREE.Mesh(towerGeometry, steelMaterial);
      tower.position.set(0, h/2 + 1, 0);
      group.add(tower);

      // Orange vent ring at base
      const towerVent = new THREE.Mesh(
        new THREE.TorusGeometry(0.5, 0.05, 8, 16),
        orangeMaterial
      );
      towerVent.position.set(0, h/2 + 0.2, 0);
      towerVent.rotation.x = Math.PI / 2;
      group.add(towerVent);

      // Burner (orange glow)
      const burner = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.5, 0.8),
        new THREE.MeshStandardMaterial({
          color: 0xFF6600,
          emissive: 0xFF6600,
          emissiveIntensity: 0.7
        })
      );
      burner.position.set(0, h/2 + 0.4, 0);
      group.add(burner);
    } else {
      // Side mounted
      const towerGeometry = new THREE.BoxGeometry(1.2, h * 0.8, 1.5);
      const tower = new THREE.Mesh(towerGeometry, steelMaterial);
      tower.position.set(l/2 + 1, 0, 0);
      group.add(tower);

      const towerVent = new THREE.Mesh(
        new THREE.TorusGeometry(0.4, 0.05, 8, 16),
        orangeMaterial
      );
      towerVent.position.set(l/2 + 0.5, 0, 0);
      towerVent.rotation.y = Math.PI / 2;
      group.add(towerVent);
    }

    // Conveyor tubes
    const tubeCount = parseInt(config.conveyorTubes) || 0;
    if (tubeCount > 0) {
      const tubeGeometry = new THREE.CylinderGeometry(0.15, 0.15, w + 2, 16);
      for (let i = 0; i < tubeCount; i++) {
        const x = (i - (tubeCount - 1) / 2) * (l / (tubeCount + 1));
        const tube = new THREE.Mesh(tubeGeometry, steelMaterial);
        tube.position.set(x, h/2 + 0.5, 0);
        tube.rotation.x = Math.PI / 2;
        group.add(tube);

        // Orange seals at entry/exit
        const sealGeometry = new THREE.TorusGeometry(0.18, 0.03, 8, 16);
        const frontSeal = new THREE.Mesh(sealGeometry, orangeMaterial);
        frontSeal.position.set(x, h/2 + 0.5, w/2 + 1);
        group.add(frontSeal);

        const backSeal = frontSeal.clone();
        backSeal.position.set(x, h/2 + 0.5, -w/2 - 1);
        group.add(backSeal);
      }
    }

    // Floor
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(l + 4, 0.2, w + 2),
      new THREE.MeshStandardMaterial({
        color: 0x333333,
        metalness: 0.8,
        roughness: 0.4
      })
    );
    floor.position.set(0, -h/2 - 0.5, 0);
    group.add(floor);

    scene.add(group);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          className="bg-white border-4 border-black max-w-4xl w-full"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-black text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold" style={{ fontFamily: "'Chivo', sans-serif" }}>
                <span style={{ color: "#FF6600" }}>Interactive 3D</span> Configurator
              </h3>
              <p className="text-sm">
                {buildConfig.length}' × {buildConfig.width}' × {buildConfig.height}' | 
                {buildConfig.burnerPosition === 'side' ? ' Side Burner' : ' Top Burner'} | 
                {buildConfig.doorConfig === 'single' ? ' Single Door' : ' Double Doors'} |
                {buildConfig.conveyorTubes > 0 ? ` ${buildConfig.conveyorTubes} Tubes` : ' No Tubes'}
              </p>
            </div>
            <button onClick={onClose} className="hover:bg-white/20 p-2">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Canvas */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-4">
            <canvas ref={canvasRef} className="mx-auto border-2 border-black" />
          </div>

          {/* Controls */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-300 p-4 border-t-2 border-black">
            <div className="flex gap-3 justify-center flex-wrap">
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={autoRotate ? 'btn-orange' : 'btn-outline-orange'}
                data-testid="toggle-rotation"
              >
                <RotateCw className="w-5 h-5 inline mr-2" />
                {autoRotate ? 'Stop Rotation' : 'Auto Rotate'}
              </button>
              
              <button
                onClick={() => setShowInterior(!showInterior)}
                className="btn-outline-orange"
                data-testid="toggle-interior"
              >
                {showInterior ? <EyeOff className="w-5 h-5 inline mr-2" /> : <Eye className="w-5 h-5 inline mr-2" />}
                {showInterior ? 'Hide Interior' : 'Show Interior'}
              </button>
              
              <div className="text-sm font-semibold self-center px-4 py-2 bg-white border-2 border-black">
                <strong style={{ color: "#FF6600" }}>Controls:</strong> Click & drag to rotate manually
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default Interactive3DConfigurator;
