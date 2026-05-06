Ejercicio Aplicado a Ingeniería en Sistemas
Una empresa de desarrollo de videojuegos está construyendo un motor de
renderizado 3D minimalista. El pipeline gráfico necesita procesar una malla
poligonal (mesh) que representa una torreta de defensa en el mapa del juego.
La torreta está definida en su espacio local (Model Space) por los siguientes 6
vértices en 𝑅
3
:
𝑣⃗ 1 = (1, 0, 1), 𝑣⃗ 2 = (−1, 0, 1), 𝑣⃗ 3 = (−1, 0, −1)
𝑣⃗⃗⃗4 = (1, 0, −1), 𝑣⃗ 5 = (0, 2, 0), 𝑣⃗ 6 = (0, 1, 0)
El motor debe ejecutar el siguiente pipeline de transformaciones para llevar la torreta
de su espacio local al espacio en pantalla:
• Escala la torreta al 150% de su tamaño original (factor uniforme 1.5)
• Rota 45° alrededor del eje Y (orientar la torreta en el mapa)
• Traslada al punto (3, 0, -2) del mundo (posición en el mapa)
El sistema debe calcular la matriz de transformación que aplique las tres
operaciones en una sola multiplicación, luego debe verificar si la transformación es
un isomorfismo para finalmente obtener la transformación inversa que puede
convertir coordenadas del mundo de vuelta al espacio local de la torreta.
EJERCICIO APLICABLE
PÁGINA 4
DE 10
ALGEBRA LINEAL
Paso 1 – Matrices individuales en coordenadas homogéneas 𝑹
𝟒
Las coordenadas homogéneas permiten representar traslación como
multiplicación matricial, algo imposible en 𝑅
3 puro.
Matriz de Escala con factor s = 1.5:
𝑆 = (
1.5
0
0
0
0
1.5
0
0
0
0
1.5
0
0
0
0
1
)
Matriz de Rotación en Y con 𝜃 = 45°, donde cos (45°) = √2
2
, sen (45°) = √2
2
:
𝑅𝑦 = (
0.7071
0
−0.7071
0
0
1
0
0
0.7071
0
0.7071
0
0
0
0
1
)
Matriz de Traslación con t = (3, 0, -2):
𝑇 = (
1
0
0
0
0
1
0
0
0
0
1
0
3
0
−2
1
)
EJERCICIO APLICABLE
PÁGINA 5
DE 10
ALGEBRA LINEAL
Paso 2 – Composición, 𝑴 = 𝑻 ∗ 𝑹𝒚 ∗ 𝑺
El orden importa. Primero se escala, luego se rota, luego se traslada. En álgebra
línea la composición se aplica de derecha a izquierda.
Primero 𝑹𝒚 ∗ 𝑺
𝑅𝑦 ∗ 𝑆 = (
0.7071
0
−0.7071
0
0
1
0
0
0.7071
0
0.7071
0
0
0
0
1
) ∗ (
1.5
0
0
0
0
1.5
0
0
0
0
1.5
0
0
0
0
1
)
• Fila 1: (0.7071 ∗ 1.5, 0 ∗ 1.5, 0.7071 ∗ 1.5, 0) = (1.0607, 0, 1.0607, 0)
• Fila 2: (0 ∗ 1.5, 1 ∗ 1.5, 0 ∗ 1.5, 0) = (0, 1.5, 0, 0)
• Fila 3: (−0.7071 ∗ 1.5, 0 ∗ 1.5, 0.7071 ∗ 1.5, 0) = (−1.0607, 0, 1.0607, 0)
• Fila 4: (0, 0, 0, 1)
𝑅𝑦 ∗ 𝑆 = (
1.0607
0
−1.0607
0
0
1.5
0
0
1.0607
0
1.0607
0
0
0
0
1
)
Segundo 𝑻 ∗ (𝑹𝒚 ∗ 𝑺)
𝑀 = (
1
0
0
0
0
1
0
0
0
0
1
0
3
0
−2
1
) ∗ (
1.0607
0
−1.0607
0
0
1.5
0
0
1.0607
0
1.0607
0
0
0
0
1
)
• Fila 1: (1.0607, 0, 1.0607, 3)
• Fila 2: (0, 1.5, 0, 0)
• Fila 3: (-1.0607, 0, 1.0607, -2)
• Fila 4: (0, 0, 0, 1)
𝑀 = (
1.0607
0
−1.0607
0
0
1.5
0
0
1.0607
0
1.0607
0
3
0
−2
1
)
EJERCICIO APLICABLE
PÁGINA 6
DE 10
ALGEBRA LINEAL
Paso 3 – Aplicar M a todos los vértices
Cada vértice se extiende a coordenadas homogéneas: v = (x, y, z) → (x, y, z, 1).
𝑽𝟏 = (𝟏, 𝟎, 𝟏, 𝟏):
𝑀 ∗ 𝑉1 = (
1.0607(1) + 0 + 1.0607(1) + 3
0 + 0 + 0 + 0
−1.0607(1) + 0 + 1.0607(1) − 2(1)
0 + 0 + 0 + 1
) = (
5.1214
0
−2
1
)
𝑽𝟐 = (−𝟏, 𝟎, 𝟏, 𝟏):
𝑀 ∗ 𝑉1 = (
1.0607(−1) + 0 + 1.0607(1) + 3
0 + 0 + 0 + 0
−1.0607(−1) + 0 + 1.0607(1) − 2(1)
0 + 0 + 0 + 1
) = (
3
0
0.1214
1
)
𝑽𝟑 = (−𝟏, 𝟎, −𝟏, 𝟏):
𝑀 ∗ 𝑉1 = (
1.0607(−1) + 0 + 1.0607(−1) + 3
0 + 0 + 0 + 0
−1.0607(−1) + 0 + 1.0607(−1) − 2(1)
0 + 0 + 0 + 1
) = (
0.8786
0
−2
1
)
𝑽𝟒 = (𝟏, 𝟎, −𝟏, 𝟏):
𝑀 ∗ 𝑉1 = (
1.0607(1) + 0 + 1.0607(−1) + 3
0 + 0 + 0 + 0
−1.0607(1) + 0 + 1.0607(−1) − 2(1)
0 + 0 + 0 + 1
) = (
3
0
−4.1214
1
)
𝑽𝟓 = (𝟎, 𝟐, 𝟎, 𝟏):
𝑀 ∗ 𝑉1 = (
1.0607(0) + 0(2) + 1.0607(0) + 3(1)
0(0) + 1.5(2) + 0(0) + 0
0 + 0 + 0 − 2
0 + 0 + 0 + 1
) = (
3
3
−2
1
)
𝑽𝟔 = (𝟎, 𝟏, 𝟎, 𝟏):
𝑀 ∗ 𝑉1 = (
1.0607(0) + 0 + 1.0607(0) + 3
0 + 1.5(1) + 0 + 0
−1.0607(0) + 0 + 1.0607(0) − 2(1)
0 + 0 + 0 + 1
) = (
3
1.5
−2
1
)
EJERCICIO APLICABLE
PÁGINA 7
DE 10
ALGEBRA LINEAL
Paso 4 – Verificar que M es un isomorfismo
Una transformación lineal es isomorfismo solo si su matriz es invertible, lo cual
equivale a que su determinante sea diferente de cero.
Para la parte lineal 3x3 de M (ignorando la fila/columna homogénea):
𝑀3𝑥3 = (
1.0607 0 1.0607
0
−1.0607
1.5
0
0
1.0607
)
Expandiendo por la segunda fila (un solo término no nulo):
det(𝑀3𝑥3
) = 1.5 ∗ det (
1.0607 1.0607
−1.0607 1.0607)
= 1.5 ∗ [(1.0607)(1.0607) − (1.0607)(−1.0607)]
= 1.5 ∗ [1.125 + 1.125] = 1.5 ∗ 2.25 = 3.375
Entonces, como det(M) = 3.375, es diferente de cero, la transformación es
invertible → es un isomorfismo. Esto garantiza que cada punto del mundo
corresponde exactamente a un punto en el espacio local y viceversa.
Geométricamente tiene sentido: escalar, rotar y trasladar no dañan dimensiones ni
generan dependencias lineales.
EJERCICIO APLICABLE
PÁGINA 8
DE 10
ALGEBRA LINEAL
Paso 5 – Transformación inversa 𝑴−𝟏
La inversa permite convertir coordenadas del mundo de vuelta al espacio local.
Para una composición 𝑀 = 𝑇 ∗ 𝑅 ∗ 𝑆, la inversa es:
𝑀−1 = 𝑆
−1
∗ 𝑅
−1
∗ 𝑇
−1
Se puede tener en cuenta que, si se tienen dos matrices invertibles A y B, se
cumple: (𝐴𝐵)
−1 = 𝐵
−1𝐴
−1
.
Aquí el orden se invierte, si para ir de A a B se hacen dos pasos, para devolverse
se tiene que deshacer el último paso primero.
(𝑇 ∗ 𝑅 ∗ 𝑆)
−1 = 𝑆
−1
∗ 𝑅
−1
∗ 𝑇
−1
Si se conocen las propiedades de cada tipo de matriz es fácil calcular su inversa.
Inversa de matriz de Escala
Esta es la matriz:
𝑆 = (
1.5
0
0
0
0
1.5
0
0
0
0
1.5
0
0
0
0
1
)
Es una matriz diagonal. La inversa de cualquier matriz diagonal es simplemente
tomar el recíproco de cada elemento en la diagonal, menos en la columna
homogénea:
𝑆 =
(


1
1.5
0
0
0
0
1
1.5
0
0
0
0
1
1.5
0
0
0
0
1
)


= (
0.66
0
0
0
0
0.66
0
0
0
0
0.66
0
0
0
0
1
)
Inversa de matriz de Rotación
Las matrices de rotación son matrices ortogonales, lo que significa que sus
columnas forman un conjunto ortogonal. Para cualquier matriz ortogonal Q se
cumple una propiedad:
𝑄
−1 = 𝑄
𝑇
EJERCICIO APLICABLE
PÁGINA 9
DE 10
ALGEBRA LINEAL
La inversa es simplemente la transpuesta (intercambiar filas por columnas):
𝑅𝑦
−1 = 𝑅𝑦
𝑇 = (
0.7071
0
0.7071
0
0
1
0
0
−0.7071
0
0.7071
0
0
0
0
1
)
Inversa de matriz de Traslación
La inversa de una traslación es simplemente negar el vector de traslación:
𝑇
−1 = (
1
0
0
0
0
1
0
0
0
0
1
0
−3
0
2
1
)
Composición final
Ahora se multiplican las tres inversas en orden invertido.
Primero: R-1 * T-1
𝑅𝑦
𝑇
∗ 𝑇
−1 = (
0.7071
0
0.7071
0
0
1
0
0
−0.7071
0
0.7071
0
0
0
0
1
) ∗ (
1
0
0
0
0
1
0
0
0
0
1
0
−3
0
2
1
)
Realmente solo es necesario tener en cuenta el procedimiento con la última
columna:
• Fila 1, col 4: 0.7071(−3) + 0 + (−0.7071) (2) + 0 = −2.1213 − 1.4142 =
−3.5355
• Fila 2, col 4: 0(−3) + 1(0) + 0(2) + 0 = 0
• Fila 3, col 4: 0.7071(−3) + 0(0) + 0.7071(2) + 0 = −2.1213 + 1.4142 =
−0.7071
• Fila 4, col 4: 1
𝑅𝑦
𝑇
∗ 𝑇
−1 = (
0.7071
0
0.7071
0
0
1
0
0
−0.7071
0
0.7071
0
−3.5355
0
−0.7071
1
)
EJERCICIO APLICABLE
PÁGINA 10
DE 10
ALGEBRA LINEAL
Segundo: S-1(R-1*T-1)
Solo se multiplica cada fila por 0.6 con excepción de la última.
𝑀−1 = (
0.4714 0 −0.4714 −2.3570
0 0.66 0 0
0.4714
0
0
0
0.4714 −0.4714
0 1
)
Verificación 𝑽𝟏 = (𝟓. 𝟏𝟐𝟏𝟒, 𝟎, −𝟐, 𝟏)
Componente x:
0.4714(5.1214) + 0 + (−0.4714)(−2) + (−2.3570)
= 2.4142 + 0.9428 − 2.3570 = 1
Componente y:
0 + 0.66(0) + 0 + 0 = 0
Componente z:
0.4714(5.1214) + 0 + 0.4714(−2) + (−0.4714)
= 2.4142 − 0.9428 − 0.4714 = 1