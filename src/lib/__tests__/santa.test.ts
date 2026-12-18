import assert from "node:assert/strict";
import {describe, it} from "node:test";
import {
    MAX_CARTA_LENGTH,
    MAX_CIUDAD_LENGTH,
    MAX_DESEO_LENGTH,
    MAX_NOMBRE_LENGTH,
    obtenerEtiquetaEstilo,
    validarDatosCarta,
} from "../santa.ts";

describe("validarDatosCarta", () => {
    it("acepta datos válidos y normaliza espacios", () => {
        const res = validarDatosCarta({
            nombre: "  Sofía  ",
            ciudad: "  Ciudad de México ",
            carta: "  Querido Santa, quiero paz.  ",
            deseo: "  Un telescopio  ",
            estilo: "elfos",
        });

        assert.equal(res.ok, true);
        if (res.ok) {
            assert.deepEqual(res.datos, {
                nombre: "Sofía",
                ciudad: "Ciudad de México",
                carta: "Querido Santa, quiero paz.",
                deseo: "Un telescopio",
                estilo: "elfos",
            });
        }
    });

    it("usa 'aleatorio' cuando estilo es inválido o vacío", () => {
        const res = validarDatosCarta({
            nombre: "Luis",
            ciudad: "Monterrey",
            carta: "Hola Santa",
            estilo: "desconocido",
        });

        assert.equal(res.ok, true);
        if (res.ok) {
            assert.equal(res.datos.estilo, "aleatorio");
            assert.equal(res.datos.deseo, undefined);
        }
    });

    it("rechaza campos obligatorios vacíos", () => {
        const res = validarDatosCarta({
            nombre: "   ",
            ciudad: "Quito",
            carta: "Hola",
        });
        assert.equal(res.ok, false);
    });

    it("rechaza nombre, ciudad, deseo o carta que excedan el máximo", () => {
        assert.equal(
            validarDatosCarta({
                nombre: "a".repeat(MAX_NOMBRE_LENGTH + 1),
                ciudad: "Lima",
                carta: "Hola",
            }).ok,
            false
        );

        assert.equal(
            validarDatosCarta({
                nombre: "Ana",
                ciudad: "a".repeat(MAX_CIUDAD_LENGTH + 1),
                carta: "Hola",
            }).ok,
            false
        );

        assert.equal(
            validarDatosCarta({
                nombre: "Ana",
                ciudad: "Lima",
                carta: "Hola",
                deseo: "a".repeat(MAX_DESEO_LENGTH + 1),
            }).ok,
            false
        );

        assert.equal(
            validarDatosCarta({
                nombre: "Ana",
                ciudad: "Lima",
                carta: "a".repeat(MAX_CARTA_LENGTH + 1),
            }).ok,
            false
        );
    });
});

describe("obtenerEtiquetaEstilo", () => {
    it("devuelve etiqueta legible para estilos específicos y null para aleatorio", () => {
        assert.equal(obtenerEtiquetaEstilo("clasico"), "Clásico y Cálido");
        assert.equal(obtenerEtiquetaEstilo("elfos"), "Divertido con Elfos");
        assert.equal(obtenerEtiquetaEstilo("poetico"), "Poético y Mágico");
        assert.equal(obtenerEtiquetaEstilo("aleatorio"), null);
        assert.equal(obtenerEtiquetaEstilo(undefined), null);
    });
});
