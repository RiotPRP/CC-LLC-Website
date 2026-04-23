import React, { useState, useRef, useEffect } from 'react';
import { X, RotateCw, Eye, EyeOff, ZoomIn, ZoomOut } from 'lucide-react';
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
  const zoomLevel = useRef(1);

  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xF0F0F0);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, 800 / 600, 0.1, 1000);
    camera.position.set(14, 8, 14);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true
    });
    renderer.setSize(800, 600);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.7);
    keyLight.position.set(15, 15, 10);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-10, 10, -10);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xFFAA44, 0.2);
    rimLight.position.set(0, -5, -15);
    scene.add(rimLight);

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
      ovenGroupRef.current.rotation.x = Math.max(
        -Math.PI / 4,
        Math.min(Math.PI / 4, ovenGroupRef.current.rotation.x + deltaY * 0.01)
      );
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      mouseDown.current = false;
    };

    const handleWheel = (e) => {
      e.preventDefault();
      if (!cameraRef.current) return;
      const factor = e.deltaY > 0 ? 1.05 : 0.95;
      zoomLevel.current = Math.max(0.5, Math.min(2.5, zoomLevel.current * factor));
      const basePos = new THREE.Vector3(14, 8, 14);
      cameraRef.current.position.copy(basePos.multiplyScalar(zoomLevel.current));
      cameraRef.current.lookAt(0, 0, 0);
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      cancelAnimationFrame(animationId);
      renderer.dispose();
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('wheel', handleWheel);
    };
  }, [isOpen, buildConfig, showInterior, autoRotate]);

  const createOven = (scene, config, showInside) => {
    if (ovenGroupRef.current) {
      scene.remove(ovenGroupRef.current);
    }

    const group = new THREE.Group();
    ovenGroupRef.current = group;

    const lengthFeet = parseFloat(config.length) || 25;
    const widthFeet = parseFloat(config.width) || 18;
    const heightFeet = parseFloat(config.height) || 10;

    const scale = 0.35;
    // CRITICAL ORIENTATION:
    // X axis = width (shorter dimension, 18') - FRONT/BACK sides with DOORS
    // Z axis = length (longer dimension, 25') - LEFT/RIGHT sides with CHANNELS/PLENUMS
    const xSize = widthFeet * scale;   // 18' side along X
    const zSize = lengthFeet * scale;  // 25' side along Z
    const h = heightFeet * scale;

    // Materials
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: 0xC8C8C8,
      metalness: 0.7,
      roughness: 0.35
    });

    const darkSteelMaterial = new THREE.MeshStandardMaterial({
      color: 0x808080,
      metalness: 0.6,
      roughness: 0.4
    });

    const orangeMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF6600,
      metalness: 0.5,
      roughness: 0.3
    });

    const orangeGlowMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF6600,
      emissive: 0xFF6600,
      emissiveIntensity: 0.4
    });

    const wallThickness = 0.08;

    // ========== WALLS ==========

    // LEFT WALL (longer side, Z axis = 25') — PLENUM/HONEYCOMB WALL
    if (!showInside) {
      const leftWall = new THREE.Mesh(
        new THREE.BoxGeometry(wallThickness, h, zSize),
        steelMaterial
      );
      leftWall.position.set(-xSize / 2, 0, 0);
      group.add(leftWall);
    }

    // RIGHT WALL (longer side, Z axis = 25') — PLENUM/HONEYCOMB WALL
    if (!showInside) {
      const rightWall = new THREE.Mesh(
        new THREE.BoxGeometry(wallThickness, h, zSize),
        steelMaterial
      );
      rightWall.position.set(xSize / 2, 0, 0);
      group.add(rightWall);
    }

    // FRONT WALL (shorter side, X axis = 18') — DOOR WALL
    const frontWall = new THREE.Mesh(
      new THREE.BoxGeometry(xSize, h, wallThickness),
      steelMaterial
    );
    frontWall.position.set(0, 0, zSize / 2);
    if (!showInside) group.add(frontWall);

    // BACK WALL (shorter side, X axis = 18') — DOOR WALL
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(xSize, h, wallThickness),
      steelMaterial
    );
    backWall.position.set(0, 0, -zSize / 2);
    if (!showInside) group.add(backWall);

    // TOP
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(xSize, wallThickness, zSize),
      steelMaterial
    );
    top.position.set(0, h / 2, 0);
    group.add(top);

    // BOTTOM (12-gauge industrial floor)
    const bottom = new THREE.Mesh(
      new THREE.BoxGeometry(xSize, wallThickness * 2, zSize),
      new THREE.MeshStandardMaterial({
        color: 0x3A3A3A,
        metalness: 0.5,
        roughness: 0.6
      })
    );
    bottom.position.set(0, -h / 2, 0);
    group.add(bottom);

    // ========== HONEYCOMB PLENUMS (on LONGER sides — left & right walls) ==========
    // These are the 25' long walls with honeycomb membrane cutouts

    const honeycombRows = Math.floor(h / 0.4);
    const honeycombCols = Math.floor(zSize / 0.4);

    // Left wall honeycomb circles
    for (let row = 0; row < honeycombRows; row++) {
      for (let col = 0; col < honeycombCols; col++) {
        const y = (row / (honeycombRows - 1) - 0.5) * (h - 0.5);
        const z = (col / (honeycombCols - 1) - 0.5) * (zSize - 0.5);

        const circle = new THREE.Mesh(
          new THREE.CircleGeometry(0.08, 12),
          orangeGlowMaterial
        );
        circle.position.set(-xSize / 2 - 0.045, y, z);
        circle.rotation.y = Math.PI / 2;
        group.add(circle);
      }
    }

    // Right wall honeycomb circles (mirror)
    for (let row = 0; row < honeycombRows; row++) {
      for (let col = 0; col < honeycombCols; col++) {
        const y = (row / (honeycombRows - 1) - 0.5) * (h - 0.5);
        const z = (col / (honeycombCols - 1) - 0.5) * (zSize - 0.5);

        const circle = new THREE.Mesh(
          new THREE.CircleGeometry(0.08, 12),
          orangeGlowMaterial
        );
        circle.position.set(xSize / 2 + 0.045, y, z);
        circle.rotation.y = -Math.PI / 2;
        group.add(circle);
      }
    }

    // ========== PLENUM BOXES (inside, along bottom of LONGER walls) ==========
    const plenumBoxHeight = h * 0.2;
    const plenumBoxDepth = 0.3;

    // Left plenum box (inside left wall, bottom)
    const leftPlenumBox = new THREE.Mesh(
      new THREE.BoxGeometry(plenumBoxDepth, plenumBoxHeight, zSize - 0.2),
      darkSteelMaterial
    );
    leftPlenumBox.position.set(-xSize / 2 + plenumBoxDepth / 2 + wallThickness, -h / 2 + plenumBoxHeight / 2 + wallThickness, 0);
    group.add(leftPlenumBox);

    // Right plenum box (inside right wall, bottom)
    const rightPlenumBox = new THREE.Mesh(
      new THREE.BoxGeometry(plenumBoxDepth, plenumBoxHeight, zSize - 0.2),
      darkSteelMaterial
    );
    rightPlenumBox.position.set(xSize / 2 - plenumBoxDepth / 2 - wallThickness, -h / 2 + plenumBoxHeight / 2 + wallThickness, 0);
    group.add(rightPlenumBox);

    // Intake vent (top center of left wall) — orange accent
    const intakeVent = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.5, 0.6),
      orangeMaterial
    );
    intakeVent.position.set(-xSize / 2 - 0.07, h / 2 - 0.35, 0);
    group.add(intakeVent);

    // ========== DOUBLE DOORS on FRONT (shorter 18' side) ==========
    const doorWidth = xSize * 0.44;
    const doorHeight = h * 0.88;
    const doorThickness = 0.12;

    // Front left door
    const frontLeftDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, doorThickness),
      orangeMaterial
    );
    frontLeftDoor.position.set(-doorWidth / 2 - 0.06, 0, zSize / 2 + doorThickness / 2 + 0.02);
    group.add(frontLeftDoor);

    // Front left door handle
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.8, roughness: 0.2 });
    const flHandle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.08), handleMat);
    flHandle.position.set(-0.06 + 0.08, 0, zSize / 2 + doorThickness + 0.06);
    group.add(flHandle);

    // Front right door
    const frontRightDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, doorThickness),
      orangeMaterial
    );
    frontRightDoor.position.set(doorWidth / 2 + 0.06, 0, zSize / 2 + doorThickness / 2 + 0.02);
    group.add(frontRightDoor);

    // Front right door handle
    const frHandle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.08), handleMat);
    frHandle.position.set(0.06 - 0.08, 0, zSize / 2 + doorThickness + 0.06);
    group.add(frHandle);

    // Door seam line (center gap between front doors)
    const frontSeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, doorHeight, doorThickness + 0.04),
      new THREE.MeshStandardMaterial({ color: 0x222222 })
    );
    frontSeam.position.set(0, 0, zSize / 2 + doorThickness / 2 + 0.02);
    group.add(frontSeam);

    // ========== DOUBLE DOORS on BACK (shorter 18' side) ==========
    const backLeftDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, doorThickness),
      orangeMaterial
    );
    backLeftDoor.position.set(-doorWidth / 2 - 0.06, 0, -zSize / 2 - doorThickness / 2 - 0.02);
    group.add(backLeftDoor);

    const backRightDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, doorThickness),
      orangeMaterial
    );
    backRightDoor.position.set(doorWidth / 2 + 0.06, 0, -zSize / 2 - doorThickness / 2 - 0.02);
    group.add(backRightDoor);

    // Back door seam
    const backSeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, doorHeight, doorThickness + 0.04),
      new THREE.MeshStandardMaterial({ color: 0x222222 })
    );
    backSeam.position.set(0, 0, -zSize / 2 - doorThickness / 2 - 0.02);
    group.add(backSeam);

    // ========== EXTERNAL VENT CHANNELS (along LONGER sides, bottom to roof) ==========
    const channelWidth = 0.25;
    const channelDepth = 0.2;

    // Left side — two vent channels running from bottom, up the wall, to the roof
    const leftChannel1 = new THREE.Mesh(
      new THREE.BoxGeometry(channelDepth, h + 0.5, channelWidth),
      darkSteelMaterial
    );
    leftChannel1.position.set(-xSize / 2 - channelDepth / 2 - 0.02, 0.25, -zSize * 0.3);
    group.add(leftChannel1);

    const leftChannel2 = new THREE.Mesh(
      new THREE.BoxGeometry(channelDepth, h + 0.5, channelWidth),
      darkSteelMaterial
    );
    leftChannel2.position.set(-xSize / 2 - channelDepth / 2 - 0.02, 0.25, zSize * 0.3);
    group.add(leftChannel2);

    // Right side — two vent channels
    const rightChannel1 = new THREE.Mesh(
      new THREE.BoxGeometry(channelDepth, h + 0.5, channelWidth),
      darkSteelMaterial
    );
    rightChannel1.position.set(xSize / 2 + channelDepth / 2 + 0.02, 0.25, -zSize * 0.3);
    group.add(rightChannel1);

    const rightChannel2 = new THREE.Mesh(
      new THREE.BoxGeometry(channelDepth, h + 0.5, channelWidth),
      darkSteelMaterial
    );
    rightChannel2.position.set(xSize / 2 + channelDepth / 2 + 0.02, 0.25, zSize * 0.3);
    group.add(rightChannel2);

    // Horizontal channel runs along roof from left channels to center chimney
    const leftRoofChannel = new THREE.Mesh(
      new THREE.BoxGeometry(xSize / 2 + channelDepth, channelWidth, channelWidth),
      darkSteelMaterial
    );
    leftRoofChannel.position.set(-xSize / 4, h / 2 + 0.5 + channelWidth / 2, 0);
    group.add(leftRoofChannel);

    const rightRoofChannel = new THREE.Mesh(
      new THREE.BoxGeometry(xSize / 2 + channelDepth, channelWidth, channelWidth),
      darkSteelMaterial
    );
    rightRoofChannel.position.set(xSize / 4, h / 2 + 0.5 + channelWidth / 2, 0);
    group.add(rightRoofChannel);

    // ========== CENTRAL CHIMNEY STACK (Filter -> Fan -> Burner) ==========
    const chimneyX = 0;
    const chimneyBaseY = h / 2 + 0.5;

    // Burner box (lowest in the stack, sits on roof)
    const burner = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.5, 0.7),
      new THREE.MeshStandardMaterial({
        color: 0xFF6600,
        emissive: 0xFF4400,
        emissiveIntensity: 0.5
      })
    );
    burner.position.set(chimneyX, chimneyBaseY + 0.25, 0);
    group.add(burner);

    // Fan housing (squirrel cage fan, cylindrical)
    const fanHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.4, 0.4, 20),
      new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.7, roughness: 0.3 })
    );
    fanHousing.position.set(chimneyX, chimneyBaseY + 0.75, 0);
    group.add(fanHousing);

    // Fan blades visual
    const fanBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.04, 0.08),
      orangeMaterial
    );
    fanBlade.position.set(chimneyX, chimneyBaseY + 0.75, 0);
    group.add(fanBlade);

    const fanBlade2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.04, 0.6),
      orangeMaterial
    );
    fanBlade2.position.set(chimneyX, chimneyBaseY + 0.75, 0);
    group.add(fanBlade2);

    // Exhaust pipe (from fan up to filter)
    const exhaustPipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.3, 1.5, 16),
      steelMaterial
    );
    exhaustPipe.position.set(chimneyX, chimneyBaseY + 1.7, 0);
    group.add(exhaustPipe);

    // Filter box (top of chimney)
    const filter = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.12, 0.8),
      new THREE.MeshStandardMaterial({ color: 0x404040, metalness: 0.5, roughness: 0.6 })
    );
    filter.position.set(chimneyX, chimneyBaseY + 2.5, 0);
    group.add(filter);

    // Filter mesh lines
    for (let i = -3; i <= 3; i++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.01, 0.02),
        orangeMaterial
      );
      line.position.set(chimneyX, chimneyBaseY + 2.57, i * 0.1);
      group.add(line);
    }

    // ========== CONVEYOR TUBES (if configured) ==========
    const tubeCount = parseInt(config.conveyorTubes) || 0;
    if (tubeCount > 0) {
      for (let i = 0; i < tubeCount; i++) {
        const spacing = xSize / (tubeCount + 1);
        const xPos = -xSize / 2 + spacing * (i + 1);

        // Tube runs through the oven along Z (longer dimension)
        const tube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, zSize + 0.8, 12),
          steelMaterial
        );
        tube.position.set(xPos, h / 2 + 0.2, 0);
        tube.rotation.x = Math.PI / 2;
        group.add(tube);

        // Orange seals at front/back entries
        const sealGeo = new THREE.TorusGeometry(0.11, 0.02, 8, 16);
        const frontSeal = new THREE.Mesh(sealGeo, orangeMaterial);
        frontSeal.position.set(xPos, h / 2 + 0.2, zSize / 2 + 0.4);
        group.add(frontSeal);

        const backSeal = new THREE.Mesh(sealGeo, orangeMaterial);
        backSeal.position.set(xPos, h / 2 + 0.2, -zSize / 2 - 0.4);
        group.add(backSeal);
      }
    }

    // ========== PID Controller (5ft off floor on right wall) ==========
    const pidBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.3, 0.25),
      new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.6, roughness: 0.3 })
    );
    pidBox.position.set(xSize / 2 + 0.1, -h / 2 + 1.75 * scale, zSize / 2 - 0.5);
    group.add(pidBox);

    // PID screen (orange glow)
    const pidScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.15, 0.15),
      orangeGlowMaterial
    );
    pidScreen.position.set(xSize / 2 + 0.18, -h / 2 + 1.75 * scale, zSize / 2 - 0.5);
    group.add(pidScreen);

    // ========== GROUND PLATFORM ==========
    const platform = new THREE.Mesh(
      new THREE.BoxGeometry(xSize + 2, 0.15, zSize + 2),
      new THREE.MeshStandardMaterial({
        color: 0x2A2A2A,
        metalness: 0.4,
        roughness: 0.7
      })
    );
    platform.position.set(0, -h / 2 - 0.2, 0);
    group.add(platform);

    // ========== DIMENSION LABELS (edge lines) ==========
    // Front edge line (width label)
    const frontEdge = new THREE.Mesh(
      new THREE.BoxGeometry(xSize, 0.02, 0.02),
      orangeMaterial
    );
    frontEdge.position.set(0, -h / 2 - 0.35, zSize / 2 + 0.5);
    group.add(frontEdge);

    // Side edge line (length label)
    const sideEdge = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.02, zSize),
      orangeMaterial
    );
    sideEdge.position.set(-xSize / 2 - 0.5, -h / 2 - 0.35, 0);
    group.add(sideEdge);

    scene.add(group);
  };

  const handleZoom = (direction) => {
    if (!cameraRef.current) return;
    const factor = direction === 'in' ? 0.85 : 1.15;
    zoomLevel.current = Math.max(0.5, Math.min(2.5, zoomLevel.current * factor));
    const basePos = new THREE.Vector3(14, 8, 14);
    cameraRef.current.position.copy(basePos.multiplyScalar(zoomLevel.current));
    cameraRef.current.lookAt(0, 0, 0);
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
        data-testid="3d-configurator-modal"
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
              <p className="text-sm" data-testid="3d-config-dimensions">
                {buildConfig.length}' L (sides) x {buildConfig.width}' W (doors) x {buildConfig.height}' H |
                {buildConfig.burnerPosition === 'side' ? ' Side Burner' : ' Top Burner'} |
                {buildConfig.doorConfig === 'single' ? ' Single Door' : ' Double Doors F/B'} |
                {parseInt(buildConfig.conveyorTubes) > 0 ? ` ${buildConfig.conveyorTubes} Tubes` : ' No Tubes'}
              </p>
            </div>
            <button onClick={onClose} className="hover:bg-white/20 p-2" data-testid="close-3d-modal">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-4">
            <canvas
              ref={canvasRef}
              className="mx-auto border-2 border-black cursor-grab active:cursor-grabbing"
              data-testid="3d-canvas"
            />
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
                {showInterior ? 'Show Exterior' : 'Show Interior'}
              </button>

              <button
                onClick={() => handleZoom('in')}
                className="btn-outline-orange"
                data-testid="zoom-in-btn"
              >
                <ZoomIn className="w-5 h-5 inline mr-1" /> Zoom In
              </button>

              <button
                onClick={() => handleZoom('out')}
                className="btn-outline-orange"
                data-testid="zoom-out-btn"
              >
                <ZoomOut className="w-5 h-5 inline mr-1" /> Zoom Out
              </button>

              <div className="text-sm font-semibold self-center px-4 py-2 bg-white border-2 border-black">
                <strong style={{ color: "#FF6600" }}>Controls:</strong> Drag to rotate | Scroll to zoom
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-center text-xs font-bold">
              <div className="bg-white border border-black p-2">
                <span style={{ color: "#FF6600" }}>ORANGE DOORS</span>
                <br />Front & Back ({buildConfig.width}' sides)
              </div>
              <div className="bg-white border border-black p-2">
                <span style={{ color: "#FF6600" }}>HONEYCOMB</span>
                <br />Left & Right ({buildConfig.length}' sides)
              </div>
              <div className="bg-white border border-black p-2">
                <span style={{ color: "#FF6600" }}>VENT CHANNELS</span>
                <br />External, longer sides
              </div>
              <div className="bg-white border border-black p-2">
                <span style={{ color: "#FF6600" }}>CHIMNEY</span>
                <br />Filter/Fan/Burner stack
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default Interactive3DConfigurator;
