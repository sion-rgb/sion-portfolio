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
  return function study(bay, index) {
    const obj = new T.Group();
    obj.position.set(-1.9, 0.931, 0.54);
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
        for (const x of [-.19,.17]) solid(obj,cylinder,brass,x,.34,0,.034,.04,.034);
        for (let k=0;k<16;k++) {
          const a=k*Math.PI/8;
          box(obj,brass,Math.cos(a)*.118,.16+Math.sin(a)*.118,.187,.009,.009,.04);
        }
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
        for (let k=0;k<3;k++) box(obj,dark,-.085+.083*k,.406,.1,.066,.012,.028).rotation.y=1.12;
        for (let k = 0; k < 5; k++) {
          const layer = box(
            obj,
            [brass, enamel, dark, brass, enamel][k],
            0,
            0.04 + k * 0.08,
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
        const ivory = new T.MeshStandardMaterial({ color: 0xf2e5c7, roughness: 0.42 });
        box(obj, lens, 0, 0.026, 0, 0.6, 0.052, 0.49);
        const hull = new T.Shape();
        hull.moveTo(-0.17, -0.081);
        hull.lineTo(0.17, -0.081);
        hull.quadraticCurveTo(0.235, -0.078, 0.257, 0);
        hull.quadraticCurveTo(0.235, 0.078, 0.17, 0.081);
        hull.lineTo(-0.17, 0.081);
        hull.quadraticCurveTo(-0.235, 0.078, -0.257, 0);
        hull.quadraticCurveTo(-0.235, -0.078, -0.17, -0.081);
        const hullGeometry = new T.ExtrudeGeometry(hull, {
          depth: 0.055,
          bevelSize: 0.008,
          bevelThickness: 0.009,
          bevelSegments: 2,
          curveSegments: 8
        });
        solid(obj, hullGeometry, enamel, 0, 0.065, 0, 1, 1, 1).rotation.x = -Math.PI * 0.5;

        for (const deck of [0.162, 0.23]) {
          box(obj, ivory, 0, deck, 0, 0.356, 0.059, 0.137);
          box(obj, ivory, 0, deck + 0.033, 0, 0.421, 0.014, 0.156);
          for (const side of [-1, 1]) {
            for (let window = -3; window <= 3; window++) {
              box(obj, dark, window * 0.046, deck + 0.005, side * 0.07, 0.030, 0.027, 0.004);
            }
            box(obj, brass, side * 0.189, deck - 0.027, 0, 0.063, 0.006, 0.151);
          }
        }
        box(obj, ivory, 0.056, 0.281, 0, 0.095, 0.043, 0.081);
        box(obj, dark, 0.105, 0.287, 0, 0.004, 0.021, 0.067);
        solid(obj, cylinder, enamel, -0.062, 0.291, 0, 0.014, 0.057, 0.014);
        solid(obj, cylinder, dark, -0.062, 0.32, 0, 0.017, 0.009, 0.017);
        for (const [x, z, width] of [[-0.19, 0.137, 0.14], [0.17, 0.168, 0.16], [-0.074, -0.156, 0.18], [0.185, -0.131, 0.12]]) {
          box(obj, brass, x, 0.055, z, width, 0.002, 0.006);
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
    if (index === 0) solid(obj,cylinder,brass,0,.012,0,.093,.024,.093);
    obj.rotation.y = index === 5 ? .15 : .24;
  };
}
