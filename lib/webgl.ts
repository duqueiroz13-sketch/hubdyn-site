const MIN_CORES = 4;
const MIN_MEMORY_GB = 4;

/** Há WebGL e o aparelho aguenta a nuvem densa? Senão, fica o canvas 2D. */
export const canUseWebGL = () => {
  const nav = navigator as Navigator & { deviceMemory?: number };
  if ((nav.hardwareConcurrency ?? MIN_CORES) < MIN_CORES) return false;
  if ((nav.deviceMemory ?? MIN_MEMORY_GB) < MIN_MEMORY_GB) return false;
  try {
    const probe = document.createElement("canvas");
    return !!probe.getContext("webgl2") || !!probe.getContext("webgl");
  } catch {
    return false;
  }
};
