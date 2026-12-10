import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import NoEncontrada from "../src/ui/NoEncontrada.svelte";
import Proyecto from "../src/ui/Proyecto.svelte";
import type { Proyecto as DatosProyecto } from "../src/lib/tipos.ts";

const proyecto: DatosProyecto = {
  nombre: "Demo",
  descripcion: "Una demo",
  tecnologias: ["Svelte", "TypeScript"],
  enlace: "https://ejemplo.dev"
};

describe("Proyecto.svelte", () => {
  it("muestra nombre, descripción y tecnologías", () => {
    const { body } = render(Proyecto, { props: { proyecto } });
    expect(body).toContain("Demo");
    expect(body).toContain("Una demo");
    expect(body).toContain("<li");
    expect(body).toContain('aria-label="Technologies"');
    expect(body).toContain("TypeScript");
  });

  it("enlaza solo cuando hay una URL https real", () => {
    const enlazado = render(Proyecto, { props: { proyecto } }).body;
    expect(enlazado).toContain('href="https://ejemplo.dev"');
    expect(enlazado).toContain('target="_blank"');
    expect(enlazado).toContain('rel="noopener noreferrer"');
    expect(enlazado).toContain("View Demo on GitHub");
    const pendiente = render(Proyecto, { props: { proyecto: { ...proyecto, enlace: "TODO: enlace" } } }).body;
    expect(pendiente).not.toContain("<a ");
    expect(pendiente).toContain("data-marcador");
  });

  it("muestra el enlace a la demo solo si hay una URL https válida", () => {
    const sinDemo = render(Proyecto, { props: { proyecto } }).body;
    expect(sinDemo).not.toContain("Live demo");
    const conDemo = render(Proyecto, {
      props: { proyecto: { ...proyecto, demo: "https://demo.ejemplo.dev" } }
    }).body;
    expect(conDemo).toContain('href="https://demo.ejemplo.dev"');
    expect(conDemo).toContain("Live demo");
    expect(conDemo).toContain('Live demo <span class="sr">of Demo</span>');
    expect(conDemo).toContain("View Demo on GitHub");
    for (const demo of ["javascript:alert(1)", "TODO: demo", "http://inseguro.dev"]) {
      const body = render(Proyecto, { props: { proyecto: { ...proyecto, demo } } }).body;
      expect(body).not.toContain("Live demo");
    }
  });

  it("no enlaza un javascript:", () => {
    const { body } = render(Proyecto, {
      props: { proyecto: { ...proyecto, enlace: "javascript:alert(1)" } }
    });
    expect(body).not.toContain("href=");
  });

  it("escapa HTML del contenido", () => {
    const { body } = render(Proyecto, { props: { proyecto: { ...proyecto, descripcion: "<img src=x>" } } });
    expect(body).not.toContain("<img");
  });
});

describe("NoEncontrada.svelte", () => {
  it("tiene un h1 y enlaza a inicio", () => {
    const { body } = render(NoEncontrada, { props: { inicio: "/portfolio/" } });
    expect(body).toContain("<h1");
    expect(body).toContain('href="/portfolio/"');
  });
});
