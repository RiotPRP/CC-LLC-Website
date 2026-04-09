import React, { useState, useRef, useEffect } from 'react';
import { X, RotateCw, Eye, EyeOff } from 'lucide-react';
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

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xF0F0F0);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, 800 / 600, 0.1, 1000);
    camera.position.set(12, 6, 12);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      antialias: true 
    });
    renderer.setSize(800, 600);
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.6);
    keyLight.position.set(15, 15, 10);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-10, 10, -10);
    scene.add(fillLight);

    createOven(scene, buildConfig, showInterior);

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      if (autoRotate && ovenGroupRef.current) {
        ovenGroupRef.current.rotation.y += 0.003;
      }
      
      renderer.render(scene, camera);
    };
    animate();

    const handleMouseDown = (e) => {
      mouseDown.current = true;
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!mouseDown.current || !ovenGroupRef.current) return;
      
      const deltaX = e.clientX - mousePos.current.x;
      const deltaY = e.clientY - mousePos.current.y;
      
      ovenGroupRef.current.rotation.y += deltaX * 0.01;
      ovenGroupRef.current.rotation.x = Math.max(-Math.PI/4, Math.min(Math.PI/4, ovenGroupRef.current.rotation.x + deltaY * 0.01));
      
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
    if (ovenGroupRef.current) {
      scene.remove(ovenGroupRef.current);
    }

    const group = new THREE.Group();
    ovenGroupRef.current = group;

    const length = parseFloat(config.length) || 10;
    const width = parseFloat(config.width) || 8;
    const height = parseFloat(config.height) || 6;

    const scale = 0.4;
    const l = length * scale;
    const w = width * scale;
    const h = height * scale;

    // Materials
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: 0xD0D0D0,
      metalness: 0.6,
      roughness: 0.4
    });

    const orangeMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF6600,
      metalness: 0.5,
      roughness: 0.3
    });

    // Create box structure with separate walls
    const wallThickness = 0.05;
    
    // LEFT WALL (honeycomb plenum side)
    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(wallThickness, h, w),
      steelMaterial
    );
    leftWall.position.x = -l/2;
    group.add(leftWall);

    // Honeycomb circles on left wall
    const rows = Math.floor(h / 0.5) + 1;
    const cols = Math.floor(w / 0.4) + 1;
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const y = (row / (rows - 1) - 0.5) * (h - 0.4);
        const z = (col / (cols - 1) - 0.5) * (w - 0.4);
        
        const circle = new THREE.Mesh(
          new THREE.CircleGeometry(0.1, 16),
          new THREE.MeshStandardMaterial({
            color: 0xFF8833,
            emissive: 0xFF6600,
            emissiveIntensity: 0.3
          })
        );
        circle.position.set(-l/2 - 0.03, y, z);
        circle.rotation.y = Math.PI / 2;
        group.add(circle);
      }
    }

    // Intake vent (top middle left wall) - orange
    const intakeVent = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.6, 0.5),
      orangeMaterial
    );
    intakeVent.position.set(-l/2 - 0.05, h/2 - 0.4, 0);
    group.add(intakeVent);

    // RIGHT WALL (honeycomb, no intake)
    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(wallThickness, h, w),
      steelMaterial
    );
    rightWall.position.x = l/2;
    group.add(rightWall);

    // Honeycomb circles on right wall (mirror)
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const y = (row / (rows - 1) - 0.5) * (h - 0.4);
        const z = (col / (cols - 1) - 0.5) * (w - 0.4);
        
        const circle = new THREE.Mesh(
          new THREE.CircleGeometry(0.1, 16),
          new THREE.MeshStandardMaterial({
            color: 0xFF8833,
            emissive: 0xFF6600,
            emissiveIntensity: 0.3
          })
        );
        circle.position.set(l/2 + 0.03, y, z);
        circle.rotation.y = -Math.PI / 2;
        group.add(circle);
      }
    }

    // TOP & BOTTOM
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(l, wallThickness, w),
      steelMaterial
    );
    top.position.y = h/2;
    group.add(top);

    const bottom = new THREE.Mesh(
      new THREE.BoxGeometry(l, wallThickness, w),
      steelMaterial
    );
    bottom.position.y = -h/2;
    group.add(bottom);

    // FRONT WALL (plain steel)
    const frontWall = new THREE.Mesh(
      new THREE.BoxGeometry(l, h, wallThickness),
      steelMaterial
    );
    frontWall.position.z = w/2;
    group.add(frontWall);

    // BACK WALL (plain steel)
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(l, h, wallThickness),
      steelMaterial
    );
    backWall.position.z = -w/2;
    group.add(backWall);

    // DOUBLE DOORS (orange frames) - FRONT
    const doorWidth = l * 0.45;
    const doorHeight = h * 0.9;
    
    const frontLeftDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, 0.1),
      orangeMaterial
    );
    frontLeftDoor.position.set(-doorWidth/2 - 0.05, 0, w/2 + 0.08);
    group.add(frontLeftDoor);

    const frontRightDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, 0.1),
      orangeMaterial
    );
    frontRightDoor.position.set(doorWidth/2 + 0.05, 0, w/2 + 0.08);
    group.add(frontRightDoor);

    // DOUBLE DOORS - BACK
    const backLeftDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, 0.1),
      orangeMaterial
    );
    backLeftDoor.position.set(-doorWidth/2 - 0.05, 0, -w/2 - 0.08);
    group.add(backLeftDoor);

    const backRightDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, 0.1),
      orangeMaterial
    );
    backRightDoor.position.set(doorWidth/2 + 0.05, 0, -w/2 - 0.08);
    group.add(backRightDoor);

    // BURNER TOWER SYSTEM (from sketch)
    const exhaustPipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.25, 3, 16),
      steelMaterial
    );
    exhaustPipe.position.set(l/4, h/2 + 1.5, 0);
    group.add(exhaustPipe);

    // Square filter on top
    const filter = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.08, 0.7),
      new THREE.MeshStandardMaterial({ color: 0x505050 })
    );
    filter.position.set(l/4, h/2 + 3.1, 0);
    group.add(filter);

    // Burner box with glow
    const burner = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.5, 0.6),
      new THREE.MeshStandardMaterial({
        color: 0xFF6600,
        emissive: 0xFF6600,
        emissiveIntensity: 0.5
      })
    );
    burner.position.set(l/4, h/2 + 0.5, 0);
    group.add(burner);

    // Fan cylinder
    const fan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.35, 0.3, 16),
      new THREE.MeshStandardMaterial({ color: 0x606060 })
    );
    fan.position.set(l/4, h/2 + 1.2, 0);
    group.add(fan);

    // CONVEYOR TUBES
    const tubeCount = parseInt(config.conveyorTubes) || 0;
    if (tubeCount > 0) {
      const tubeRadius = 0.1;
      for (let i = 0; i < tubeCount; i++) {
        const spacing = l / (tubeCount + 1);
        const x = -l/2 + spacing * (i + 1);
        
        const tube = new THREE.Mesh(
          new THREE.CylinderGeometry(tubeRadius, tubeRadius, w + 0.5, 16),
          steelMaterial
        );
        tube.position.set(x, h/2 + 0.3, 0);
        tube.rotation.x = Math.PI / 2;
        group.add(tube);
        
        // Orange seals at entry/exit
        const sealGeometry = new THREE.TorusGeometry(tubeRadius + 0.03, 0.015, 8, 16);
        const frontSeal = new THREE.Mesh(sealGeometry, orangeMaterial);
        frontSeal.position.set(x, h/2 + 0.3, w/2 + 0.25);
        group.add(frontSeal);
        
        const backSeal = new THREE.Mesh(sealGeometry, orangeMaterial);
        backSeal.position.set(x, h/2 + 0.3, -w/2 - 0.25);
        group.add(backSeal);
      }
    }

    // Floor
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(l + 1.5, 0.12, w + 1),
      new THREE.MeshStandardMaterial({
        color: 0x2A2A2A,
        metalness: 0.4,
        roughness: 0.7
      })
    );
    floor.position.y = -h/2 - 0.3;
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

          <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-4">
            <canvas ref={canvasRef} className="mx-auto border-2 border-black" />
          </div>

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
