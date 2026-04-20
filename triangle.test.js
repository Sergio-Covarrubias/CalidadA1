const clasificarTriangulo = require('./triangle');

describe('Clases válidas', () => {

  test('Equilátero', () => {
    // Arrange
    const a = 5, b = 5, c = 5;

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe('Equilátero');
  });

  test('Isósceles (todas las permutaciones)', () => {
    // Arrange & Act & Assert
    expect(clasificarTriangulo(5, 5, 3)).toBe('Isósceles');
    expect(clasificarTriangulo(5, 3, 5)).toBe('Isósceles');
    expect(clasificarTriangulo(3, 5, 5)).toBe('Isósceles');
  });

  test('Escaleno', () => {
    // Arrange
    const a = 4, b = 5, c = 6;

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe('Escaleno');
  });

});

describe('Clases inválidas', () => {

  test('Lados que no forman triángulo', () => {
    expect(() => clasificarTriangulo(1, 2, 3)).toThrow();
  });

  test('Lado igual a suma (borde inválido)', () => {
    expect(() => clasificarTriangulo(2, 3, 5)).toThrow();
  });

  test('Lados con cero', () => {
    expect(() => clasificarTriangulo(0, 4, 5)).toThrow();
  });

  test('Lados negativos', () => {
    expect(() => clasificarTriangulo(-1, 4, 5)).toThrow();
  });

  test('Valores flotantes', () => {
    expect(() => clasificarTriangulo(2.5, 4, 5)).toThrow();
  });

  test('Número incorrecto de parámetros', () => {
    expect(() => clasificarTriangulo(1, 2)).toThrow();
  });

});

describe('Condiciones de borde', () => {

  test('Isósceles casi equilátero', () => {
    expect(clasificarTriangulo(5, 5, 4)).toBe('Isósceles');
  });

  test('Escaleno casi isósceles', () => {
    expect(clasificarTriangulo(5, 6, 7)).toBe('Escaleno');
  });

  test('Triángulo muy pequeño', () => {
    expect(clasificarTriangulo(1, 1, 1)).toBe('Equilátero');
  });

  test('Triángulo muy grande', () => {
    expect(clasificarTriangulo(1000000, 1000000, 1000000)).toBe('Equilátero');
  });

  test('Combinación de lados muy grandes y pequeños', () => {
    expect(clasificarTriangulo(1000000, 999999, 2)).toBe('Escaleno');
  });

  test('Suma apenas menor (válido)', () => {
    expect(clasificarTriangulo(5, 6, 10)).toBe('Escaleno');
  });

  test('Suma igual (inválido)', () => {
    expect(() => clasificarTriangulo(5, 5, 10)).toThrow();
  });

  test('Suma apenas mayor (inválido)', () => {
    expect(() => clasificarTriangulo(5, 5, 11)).toThrow();
  });

});
