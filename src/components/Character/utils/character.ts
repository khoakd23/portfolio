import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  signal?: AbortSignal,
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>((resolve, reject) => {
      let blobUrl: string | undefined;
      const releaseObjectUrl = () => {
        if (blobUrl) {
          URL.revokeObjectURL(blobUrl);
          blobUrl = undefined;
        }
      };

      const disposeModel = (gltf: GLTF) => {
        gltf.scene.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          child.geometry.dispose();
          const materials = Array.isArray(child.material)
            ? child.material
            : [child.material];
          materials.forEach((material) => {
            Object.values(material).forEach((value) => {
              if (value instanceof THREE.Texture) value.dispose();
            });
            material.dispose();
          });
        });
      };

      void (async () => {
        try {
          const encryptedBlob = await decryptFile(
            "/models/character.enc",
            "Character3D#@",
          );
          if (signal?.aborted) {
            resolve(null);
            return;
          }
          blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

          loader.load(
            blobUrl,
            async (gltf) => {
              releaseObjectUrl();
              if (signal?.aborted) {
                disposeModel(gltf);
                resolve(null);
                return;
              }
              try {
                await renderer.compileAsync(gltf.scene, camera, scene);
                if (signal?.aborted) {
                  disposeModel(gltf);
                  resolve(null);
                  return;
                }
                gltf.scene.traverse((child) => {
                  if (!(child instanceof THREE.Mesh)) return;
                  child.castShadow = false;
                  child.receiveShadow = false;
                  child.frustumCulled = true;
                  if (child.name === "BODY.SHIRT") {
                    const materials = Array.isArray(child.material)
                      ? child.material
                      : [child.material];
                    materials.forEach((material) => {
                      if (!(material instanceof THREE.MeshStandardMaterial)) return;
                      material.color.set("#D83995");
                      material.emissive.set("#D83995");
                      material.emissiveIntensity = 0.14;
                      material.roughness = 0.68;
                      material.metalness = 0.05;
                      material.needsUpdate = true;
                    });
                  }
                  if (
                    !Array.isArray(child.material) &&
                    child.material instanceof THREE.ShaderMaterial
                  ) {
                    child.material.precision = "mediump";
                  }
                });
                const rightFoot = gltf.scene.getObjectByName("footR");
                const leftFoot = gltf.scene.getObjectByName("footL");
                if (rightFoot) rightFoot.position.y = 3.36;
                if (leftFoot) leftFoot.position.y = 3.36;
                resolve(gltf);
              } catch (error) {
                disposeModel(gltf);
                reject(error);
              } finally {
                dracoLoader.dispose();
              }
            },
            undefined,
            (error) => {
              releaseObjectUrl();
              dracoLoader.dispose();
              reject(error);
            },
          );
        } catch (error) {
          releaseObjectUrl();
          dracoLoader.dispose();
          reject(error);
        }
      })();
    });
  };

  return {
    loadCharacter,
    dispose: () => dracoLoader.dispose(),
  };
};

export default setCharacter;
