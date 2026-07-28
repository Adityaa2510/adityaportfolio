import { useEffect } from 'react';

export const ThreeDBackground = () => {
  useEffect(() => {
    // Only inject once
    if (document.getElementById('three-js-script')) return;
    
    const script = document.createElement('script');
    script.id = 'three-js-script';
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      const container = document.getElementById('three-canvas-container');
      if (!container || !window.THREE) return;

      const THREE = window.THREE;
      const scene = new THREE.Scene();
      // Add very subtle fog to hide the horizon
      scene.fog = new THREE.FogExp2(0x050505, 0.015);

      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.set(0, 15, 60);
      camera.lookAt(0, 0, 0);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // Grid Terrain
      const gridHelper = new THREE.GridHelper(200, 100, 0xD2FF00, 0xD2FF00);
      gridHelper.material.opacity = 0.3; // Much brighter grid
      gridHelper.material.transparent = true;
      gridHelper.position.y = -10;
      scene.add(gridHelper);

      // Geometric Core in the background
      const coreGeometry = new THREE.IcosahedronGeometry(15, 1);
      const coreMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xD2FF00, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.15 
      });
      const core = new THREE.Mesh(coreGeometry, coreMaterial);
      core.position.set(0, 20, -50);
      scene.add(core);

      // Floating Data Particles
      const particlesGeom = new THREE.BufferGeometry();
      const particlesCount = 800;
      const posArray = new Float32Array(particlesCount * 3);
      for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 150;
      }
      particlesGeom.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const particlesMat = new THREE.PointsMaterial({
        size: 0.4,
        color: 0xffffff,
        transparent: true,
        opacity: 0.8
      });
      const particlesMesh = new THREE.Points(particlesGeom, particlesMat);
      scene.add(particlesMesh);

      // Animation Loop
      let clock = new THREE.Clock();
      const animate = () => {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Rushing grid effect
        gridHelper.position.z = (elapsedTime * 15) % 2; 
        
        // Rotate core
        core.rotation.y += 0.002;
        core.rotation.x += 0.001;

        // Slow particle rotation
        particlesMesh.rotation.y = elapsedTime * 0.02;

        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        container.removeChild(renderer.domElement);
      };
    };
  }, []);

  return <div id="three-canvas-container" className="fixed inset-0 z-[1] pointer-events-none mix-blend-screen" />;
};
