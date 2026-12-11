import { describe, expect, it } from "vitest";
import { contenido } from "../src/data/contenido.ts";
import { hrefPublico } from "../src/lib/marcadores.ts";
import type { Proyecto } from "../src/lib/tipos.ts";

describe("contenido", () => {
  it("no repite tecnologías dentro de un proyecto", () => {
    for (const proyecto of contenido.proyectos) {
      expect(new Set(proyecto.tecnologias).size, proyecto.nombre).toBe(proyecto.tecnologias.length);
    }
  });

  it("no repite nombres de proyecto (clave del {#each})", () => {
    const nombres = contenido.proyectos.map((p) => p.nombre);
    expect(new Set(nombres).size).toBe(nombres.length);
  });

  it("no repite etiquetas de contacto (clave del {#each})", () => {
    const etiquetas = contenido.contactos.map((c) => c.etiqueta);
    expect(new Set(etiquetas).size).toBe(etiquetas.length);
  });

  it("toda demo definida es una URL https válida (si no, el enlace desaparece sin avisar)", () => {
    const proyectos: readonly Proyecto[] = contenido.proyectos;
    for (const p of proyectos) {
      if (p.demo !== undefined) expect(hrefPublico(p.demo), p.nombre).not.toBeNull();
    }
  });
});
