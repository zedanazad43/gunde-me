/**
 * Kurdish 3D Heritage & Educational Modules Integration Manifest
 * Connects Gundê Me with Unity 3D and Three.js Zagros Heritage visualizers.
 * 100% Hawar Latin Kurdish Script Compliant.
 */

export interface KurdishHeritage3DModule {
  id: string;
  name: string;
  type: 'unity_project' | 'threejs_webgl';
  localPath: string;
  description: string;
  status: 'active' | 'integrated';
  targetScenes: string[];
}

export const KURDISH_HERITAGE_3D_MODULES: KurdishHeritage3DModule[] = [
  {
    id: 'unity-gunde-me-3d',
    name: 'Gundê Me — Jîngeha 3D ya Unity',
    type: 'unity_project',
    localPath: 'C:\\Users\\azadz\\.gemini\\antigravity\\scratch\\Gunde_me',
    description: 'Jîngeha sê-alî ya gundê kurdewarî bi xanî, mêrg û ajalên gund di Unity de.',
    status: 'active',
    targetScenes: ['VillageMainScene.unity', 'ZagrosMeadow.unity']
  },
  {
    id: 'threejs-zagros-mishael-3d',
    name: 'Mîşaêl û Çiyayên Zagrosê 3D (Three.js WebGL)',
    type: 'threejs_webgl',
    localPath: 'C:\\Users\\azadz\\.gemini\\antigravity\\scratch\\zagros-mishael-3d',
    description: 'Modela 3D ya interaktîf a WebGL ji bo çiyayên Zagrosê û fêrbûna zimanê Kurdî di gerokê de.',
    status: 'active',
    targetScenes: ['ZagrosMountains3D', 'MishaelExplorer']
  }
];

export function getKurdishHeritage3DModule(id: string): KurdishHeritage3DModule | undefined {
  return KURDISH_HERITAGE_3D_MODULES.find(m => m.id === id);
}
