import * as T from 'three';

// Small three-dimensional studies tie each plinth to the work hanging beside it.
export function makeStudies({ solid, box, brass, dark, lightStrip, glass, orbit, cylinder }) {
  const enamel = new T.MeshStandardMaterial({ color: 0x347975, roughness: 0.27, metalness: 0.35 });
  const lacquer = new T.MeshStandardMaterial({ color: 0xe4b2a5, roughness: 0.3, metalness: 0.15 });
  const lens = new T.MeshPhysicalMaterial({
    color: 0x132833,
    roughness: 0.09,
    clearcoat: 1,
    metalness: 0.55
  });
  const bronze = new T.TorusGeometry(1, 0.09, 12, 48);
  const arch = new T.TorusGeometry(0.219, 0.021, 10, 40, Math.PI);
  return function study(bay, index) {
    const obj = new T.Group();
    obj.position.set(-1.9, 0.94, 0.54);
    bay.add(obj);
    const ring = (geo, mat, x, y, z, r) => solid(obj, geo, mat, x, y, z, r, r, r);
    const disc = (mat, x, y, z, r, d) => {
      const part = solid(obj, cylinder, mat, x, y, z, r, d, r);
      part.rotation.x = Math.PI / 2;
      return part;
    };
    switch (index) {
      case 0: {
        ring(bronze, brass, 0, 0.26, 0, 0.25);
        ring(orbit, lightStrip, 0, 0.26, 0, 0.19).rotation.y = -0.54;
        ring(glass, enamel, 0, 0.26, 0, 0.105);
        box(obj, brass, 0, 0.26, 0, 0.008, 0.5, 0.008);
        break;
      }
      case 1: {
        box(obj, dark, 0, 0.16, 0, 0.51, 0.32, 0.21);
        box(obj, brass, 0, 0.282, 0, 0.515, 0.066, 0.22);
        box(obj, dark, 0, 0.339, 0, 0.174, 0.076, 0.161);
        disc(brass, 0, 0.16, 0.128, 0.139, 0.07);
        disc(dark, 0, 0.16, 0.168, 0.12, 0.096);
        disc(lens, 0, 0.16, 0.22, 0.091, 0.012);
        ring(orbit, lightStrip, 0, 0.16, 0.229, 0.093);
        box(obj, lightStrip, 0.173, 0.28, 0.114, 0.039, 0.016, 0.01);
        break;
      }
      case 2: {
        box(obj, brass, 0, 0.14, 0, 0.34, 0.28, 0.19);
        for (const x of [-0.113, 0.113]) {
          disc(dark, x, 0.38, 0, 0.11, 0.075);
          disc(brass, x, 0.38, 0.049, 0.101, 0.02);
          for (let k = 0; k < 5; k++)
            disc(
              dark,
              x + 0.06 * Math.sin(k * 1.257),
              0.38 + 0.06 * Math.cos(k * 1.257),
              0.061,
              0.024,
              0.01
            );
        }
        box(obj, dark, 0.2, 0.14, 0, 0.07, 0.085, 0.085);
        box(obj, enamel, 0.26, 0.14, 0, 0.06, 0.145, 0.145);
        break;
      }
      case 3: {
        for (let k = 0; k < 5; k++) {
          const layer = box(
            obj,
            [brass, enamel, dark, brass, enamel][k],
            0,
            0.04 + k * 0.084,
            0,
            0.43,
            0.08,
            0.32
          );
          layer.rotation.y = k * 0.28;
        }
        break;
      }
      case 4: {
        box(obj, brass, 0, 0.15, 0, 0.02, 0.3, 0.02);
        for (let i = 0; i < 5; i++) {
          const angle = i * Math.PI * 0.4;
          solid(
            obj,
            glass,
            lacquer,
            0.135 * Math.sin(angle),
            0.27 + 0.135 * Math.cos(angle),
            0,
            0.093,
            0.131,
            0.052,
            -angle
          );
        }
        ring(glass, brass, 0, 0.27, 0.036, 0.077);
        break;
      }
      case 5: {
        ring(arch, brass, 0, 0.23, 0, 1);
        for (const side of [-1, 1]) {
          box(obj, brass, side * 0.22, 0.194, 0, 0.039, 0.1, 0.04);
          solid(obj, cylinder, dark, side * 0.19, 0.123, 0, 0.122, 0.084, 0.122, Math.PI / 2);
          solid(obj, cylinder, enamel, side * 0.243, 0.123, 0, 0.082, 0.035, 0.082, Math.PI / 2);
        }
        break;
      }
      case 6: {
        for (let i = 0; i < 9; i++) {
          const height = 0.13 + Math.sin(i * 0.98) ** 2 * 0.37;
          box(obj, i % 2 ? brass : enamel, (i - 4) * 0.057, height / 2, 0, 0.042, height, 0.14);
        }
        break;
      }
      case 7: {
        const pixels = [
          '0110000110',
          '0111111110',
          '1111111111',
          '1100110011',
          '1100110011',
          '1111111111',
          '0111111110',
          '0011001100'
        ];
        pixels.forEach((row, y) =>
          [...row].forEach((on, x) => {
            if (on === '1')
              box(
                obj,
                y === 7 ? brass : enamel,
                (x - 4.5) * 0.049,
                (7.5 - y) * 0.049,
                0,
                0.048,
                0.048,
                0.13
              );
          })
        );
      }
    }
    obj.rotation.y = 0.31;
  };
}
