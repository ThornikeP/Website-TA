// main.js
if (!window.WebGLRenderingContext) {
  console.warn('WebGL not supported');
} else {
  const canvas = document.getElementById('webgl');
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,0,1);

  const renderer = new THREE.WebGLRenderer({ canvas });
  renderer.setSize(window.innerWidth, window.innerHeight);

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
    },
    vertexShader: `void main(){gl_Position=vec4(position,1.0);}`,
    fragmentShader: `
      precision highp float;
      uniform float uTime;
      uniform vec2 uResolution;
      float rand(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
      void main(){
        vec2 uv = gl_FragCoord.xy / uResolution;
        vec3 col = mix(vec3(0.15,0.12,0.10), vec3(0.07,0.05,0.04), uv.y);
        float g = (rand(uv * uResolution + uTime*60.0)-0.5)*0.08;
        gl_FragColor = vec4(col + g,1.0);
      }
    `
  });

  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2,2), material);
  scene.add(mesh);

  function animate(){
    material.uniforms.uTime.value += 0.016;
    renderer.render(scene,camera);
    requestAnimationFrame(animate);
  }
  animate();

  gsap.from(".hero-content > *", {
    y: 30,
    opacity: 0,
    duration: 1.2,
    stagger: 0.12
  });
}
