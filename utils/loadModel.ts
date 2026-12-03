import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const modelCache = new Map<string, Promise<THREE.Group>>();

export function loadNormalizedModel(url: string, targetSize = 1.4): Promise<THREE.Group> {
  const key = `${url}::${targetSize}`;
  if (!modelCache.has(key)) {
    modelCache.set(
      key,
      loader.loadAsync(url).then((gltf) => {
        const root = gltf.scene;
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        root.scale.setScalar(targetSize / maxDim);

        const scaledBox = new THREE.Box3().setFromObject(root);
        const center = scaledBox.getCenter(new THREE.Vector3());
        root.position.sub(center);

        const wrapper = new THREE.Group();
        wrapper.add(root);
        return wrapper;
      })
    );
  }
  return modelCache.get(key)!.then((cached) => cached.clone(true));
}
