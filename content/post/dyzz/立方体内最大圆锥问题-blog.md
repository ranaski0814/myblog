---
title: "立方体内最大圆锥问题"
date: 2026-07-17T00:00:00+08:00
draft: false
math: true
toc: true
sidebar: left
banner: "images/random-2.jpg"
cover: "images/random-2.jpg"
categories:
  - 数学
tags:
  - 空间几何
  - 圆锥
  - 立方体
  - 最优化
---

# 1. 总体思路

固定圆锥底面半径为 \(1\) ，在圆锥底面圆心 \(O\) 处建立空间直角坐标系，坐标轴方向平行于立方体的棱的方向。于是，变动圆锥底面圆心到顶点 \(P\) 的矢量 \(\overrightarrow{OP}\) 时会有最小的立方体包住该圆锥，我们只需求出关于非零矢量 \(\overrightarrow{OP}\) 对应的圆锥与立方体的体积比函数，再求出最大值在何时取到即可。

# 2. 转换问题

不妨令圆锥底面圆心 \(O\) 到顶点 \(P\) 的单位向量 \(\vec{n}\left(\alpha,\beta,\gamma\right)\) 满足 \(\alpha\ge\beta\ge\gamma\ge 0\) ，设圆锥的高\(\overrightarrow{OP}=h\) ，再记圆锥构成的封闭空间（包括边界）为 \(\Omega\)

然后，在这种情况下，可以求出圆锥的各个坐标最大最小值，即：

\[
x_M=\max\left\{x|(x,y,z)\in\Omega\right\},\qquad x_m=\min\left\{x|(x,y,z)\in\Omega\right\}
\]

类似地定义 \(y_m,y_M,z_m,z_M\) ，由于立方体的棱平行坐标轴，故容易证明此时包含圆锥的最小立方体边长 \(l(\vec{n},h)=\max\{x_M-x_m,y_M-y_m,z_M-z_m\}\)

总的问题即是问 \(\dfrac{(l(\vec{n},h))^3}{\frac{1}{3}\pi h}\) 何时取最小值，为了可能的方便，先转为求 \(\dfrac{l(\vec{n},h)}{ h^{1/3}}\)

# 3. 计算立方体边长

## 3.1. 先证明坐标最大最小值总能在底面圆或顶点取到

由对称性只需证明 \(x\) 坐标的情形。由于圆锥的内点总有开邻域使得其内包含 \(x\) 坐标更大和更小的点，故不会在圆锥内点取到 \(x\) 坐标最大最小值，从而只可能在母线、顶点以及底面上取到（注意区分底面和底面圆，底面包括底面圆所在平面上其围成的内部）。
现把圆锥平行于 \(y\) 轴方向投影到 \(xOz\) 平面，这样的投影不会改变点的横坐标，且将点与点的连线段映射为点与点的连线段。于是母线的投影是底面圆投影到顶点投影的连线段，底面的投影是底面圆的投影点的连线的并集，而平面上任一线段的 \(x\) 坐标最大最小值总能在端点取到，因此圆锥的 \(x\) 坐标最大最小值一定能在底面圆或顶点处取到。

## 3.2. 计算 \(x_M-x_m\)

先计算底面圆上的 \(x\) 坐标最大最小值。底面圆方程为：

\[
\begin{cases}x^2+y^2+z^2=1 \\x\alpha+y\beta+z\gamma=0\end{cases}
\]

消去 \(z\) 得：

\[
(\alpha^2+\gamma^2)x^2+(\beta^2+\gamma^2)y^2+2\alpha\beta xy-\gamma^2=0
\]

视之为 \(y\) 得一元二次方程，由 \(\Delta\ge 0\) 得：

\[
x^2\le1-\alpha^2
\]

同理可得另外两个方向上底面圆坐标最大最小值。

## 3.3. 写出立方体边长表达式

由于已经假设 \(\vec{n}\) 在第一象限，故顶点 \(P\) 坐标均为正数，故有：

\[
x_M=\max\{\sqrt{1-\alpha^2},h\alpha\}\quad ,\quad x_m=-\sqrt{1-\alpha^2}
\]

同理另外两个方向亦是如此。综合以上即可知：

\[
l(\vec{n},h)=\max\{\sqrt{1-d^2}+\max\{hd,\sqrt{1-d^2}\}\big| d=\alpha,\beta,\gamma\}
\]

# 4. 求体积比最小值（法一）

> [!abstract]
>  这一部分内容比较多，写得也比较凌乱，总的来说就是：
> 1.尝试求下面的问题，并对式子不断变形
>
> \[
> \min\limits_{\vec{n}} \min\limits_{h>0} \frac{l(\vec{n},h)}{h^{1/3}}=\min\limits_{\vec{n}}\min\limits_{h>0} \max\{f(\alpha,h),f(\beta,h),f(\gamma,h)\}=\min\limits_{\vec{n}} M(h_2)
> \]
>
> 2.化成上面形式的问题后仍然觉得不好，改为求\(M^{-3}(h)\)，再用三角换元等方法把问题化为求一个具体的函数 \(p(\theta_1)= \dfrac{2\sqrt{1-\frac{\cos^2\theta_1}{2}}-\cos\theta_1}{8(\sqrt{1-\frac{\cos^2\theta_1}{2}})^3\sin\theta_1}\) 的最大值问题
> 3.用了换元的方法来求最大值

## 4.1. 将 \(\dfrac{l(\vec{n},h)}{h^{1/3}}\) 转化成更清晰的形式

定义函数

\[
f(d,h)=\frac{\sqrt{1-d^2}+\max\{hd,\sqrt{1-d^2}\}}{h^{1/3}},g(d,h)=\sqrt{1-d^2}+\max\{hd,\sqrt{1-d^2}\}
\]

易证对于固定的 \(d\in[0,1]\) ，\(f(d,h)\)关于 \(h\) 是单谷函数，即先单调递减再单调递增的函数，而 \(g(d,h)\) 是单调递增分段连续函数，第一段为常值，第二段为斜率等于 \(d\) 的一次函数。
对于固定的 \(\vec{n}\) 有

\[
\min\limits_{h>0} \frac{l(\vec{n},h)}{h^{1/3}}=\min\limits_{h>0} \max\{f(\alpha,h),f(\beta,h),f(\gamma,h)\}
\]

根据一系列计算可以得到最小值在 \(f(\alpha,h)=f(\gamma,h)\) 时取到最小值，为证明之，我们先做如下计算
令 :

\[
h_1=\frac{2\sqrt{1-\beta^2}-\sqrt{1-\alpha^2}}{\alpha},h_2=\frac{2\sqrt{1-\gamma^2}-\sqrt{1-\alpha^2}}{\alpha},\qquad h_3=\frac{\sqrt{1-\beta^2}}{\beta},h_4=\frac{\sqrt{1-\gamma^2}}{\gamma}
\]

其中 \(h_1\) 即是 \(f(\alpha,h)=f(\beta,h)\) 的解，而 \(h_2\) 即是 \(f(\alpha,h)=f(\gamma,h)\) 的解，后两者则是 \(f(\beta,h),f(\gamma,h)\) 的分段点。容易验证的是 \(h_3\le h_4,h_1\le h_2\)
再来验证 \(h_1\le h_3\)
设 \(\alpha=\sin(\theta_1),\beta=\sin(\theta_2),\gamma=\sin(\theta_3)\) 其中 \(\dfrac{\pi}{2}\ge\theta_1\ge\theta_2\ge\theta_3\ge 0\)
于是：

\[
h_3-h_1=\frac{1}{\alpha \beta}\times (\sin(\theta_1+\theta_2)-\sin(2\theta_2))\ge0
\]

同理有 \(h_2\le h_4\) 。从而有：

\[
\begin{cases}
f(\alpha,h)>f(\beta,h),h_1\le h\le h_3\\f(\alpha,h)>f(\gamma,h),h_2 \le h\le h_4
\end{cases}
\]

当 \(h\ge h_3\) ，注意 \(g(\alpha,h)-g(\beta,h)\) 为关于 \(h\) 的斜率非负的直线，故在 \(h_3\) 处其取到最小值，也就有:

\[
f(\alpha,h_3)-f(\beta,h_3)=\frac{g(\alpha,h_3)-g(\beta,h_3)}{h^{1/3}}\ge 0
\]

同理， \(h\ge h_4\) 时有 \(f(\alpha,h_3)-f(\gamma,h_3)\ge 0\) ，综合以上几个不等关系可知：

\[
f(\alpha,h)=\max\{f(\alpha,h),f(\beta,h),f(\gamma,h)\},h\ge h_2
\]

另外，当 \(h< h_2 \) 时，

\[
g(\alpha,h)
< g(\alpha,h_3)
= g(\gamma,h)
= 2\sqrt{1-\gamma^2},
\]

并且

\[
g(\beta,h)
= 2\sqrt{1-\beta^2}
\le g(\gamma,h).
\]

 于是
$$
\max\bigl\{f(\alpha,h),f(\beta,h),f(\gamma,h)\bigr\}= f(\gamma,h) ,
\qquad h< h_2.
$$

综上所述，

\[
M(h):= \max\bigl\{f(\alpha,h),f(\beta,h),f(\gamma,h)\bigr\} = \left\{
\begin{array}{ll}
f(\gamma,h), & h < h_2, \\
f(\alpha,h), & h \ge h_2.
\end{array}
\right.
\]

再求导可知， \(M(h)\) 在第一段单调递减，第二段上单调递增，故

\[
\min\limits_{h>0} \frac{l(\vec{n},h)}{h^{1/3}}=M(h_2)=\frac{2\sqrt{1-\gamma^2}}{(\frac{2\sqrt{1-\gamma^2}-\sqrt{1-\alpha^2}}{\alpha})^{1/3}}
\]

## 4.2. 进一步转化问题

为求其关于 \(\vec{n}\) 何时最小，只需求其三次方何时最小，沿用之前用的三角换元的记号，化为求：

\[
\min\limits_{\substack{\frac{\pi}{2}\ge\theta_1\ge\theta_2\ge\theta_3\ge0\\\sin^2\theta_1+\sin^2\theta_2+\sin^2\theta_3=1}} M^3(h_2)=\min\limits_{\substack{\frac{\pi}{2}\ge\theta_1\ge\theta_2\ge\theta_3\ge0\\\sin^2\theta_1+\sin^2\theta_2+\sin^2\theta_3=1}} \frac{8\cos^3\theta_3 \sin\theta_1}{2\cos\theta_3-\cos\theta_1}
\]

利用 \(\sin^2\theta_1+\sin^2\theta_2+\sin^2\theta_3=1,\qquad \frac{\pi}{2}\ge\theta_1\ge\theta_2\ge\theta_3\ge0\) 得到

\[
\begin{aligned}
\cos\theta_1&\ge\sqrt{2}\sin{\theta_3} \\
\cos\theta_3&\le\sqrt{2}\sin\theta_1 \\
\sin\theta_3&\le\frac{\sqrt{3}}{3}\le\sin\theta_1\\
\cos\theta_3&\ge\frac{\sqrt{6}}{3}\ge\cos\theta_1
\end{aligned}
\]

不妨固定 \(\theta_1\) 调整 \(\theta_3\) 使上式最小，但直接算看起来复杂，故算其倒数的最大值。
令

\[
h(\theta)=\frac{2\cos\theta-\cos\theta_1}{8\cos^3\theta \sin\theta_1},\qquad \sin\theta\le\frac{\sqrt{2}\cos\theta_1}{2}
\]

求导得：

\[
h'(\theta)=\frac{4\sin\theta}{8\cos^4\theta\sin\theta_1}\left(\cos\theta-\frac{3\cos\theta_1}{4}\right)
\]

又因为 \(\cos\theta_3\ge\frac{\sqrt{6}}{3}\ge\cos\theta_1\) ，故 \(h(\theta_3)\) 在 \(\theta_3\) 取最大时取到最大值，亦即 \(\sin\theta=\frac{\sqrt{2}\cos\theta_1}{2}\) 时。代入得到关于 \(\theta_1\) 的函数：

\[
p(\theta_1)= \dfrac{2\sqrt{1-\frac{\cos^2\theta_1}{2}}-\cos\theta_1}{8(\sqrt{1-\frac{\cos^2\theta_1}{2}})^3\sin\theta_1}
\]

## 4.3. 求解函数 \(p(\theta_1)\) 的最大值并说明何时取等

现在就是求函数 \(p(\theta_1)\) 的最大值问题，可以直接暴力求导，（力大无穷）可以得该函数是单谷函数，其最大值在端点处取到，带入即可得知。但这计算起来太困难了。下面给一个用换元来解决的办法。
令 \(x=\dfrac{\cos\theta_1}{\sqrt{1-\frac{\cos^2\theta_1}{2}}}\in[0,1]\) ，于是 \(p(\theta_1)\) 化为：

\[
q(x):=\dfrac{2-x}{\dfrac{16}{2+x^2}\sqrt{\dfrac{2-x^2}{2+x^2}}}
\]

再设 \(q(x)\le K\) ，这等价于：

\[
r(x):=(2-x)^2(2+x^2)^3-(16K)^2(2-x^2)\le0
\]

若 \(r(x)\) 在内点 \(x_0\in(0,1)\) 处取到最大值 \(0\) ，则必有 \(r'(x_0)=0\) 。考察 \(r(x)\) 的导数：

\[
r'(x)=2\left((16K)^2x-(1-2x)(1-x)(2-x)(2+x^2)^2\right)=0
\]

当 \(x\in[0.5,1]\) 时，后半部分的多项式恒小于等于 0，前面的 \((16K)^2x>0\) ，故 \(r'(x)>0\)
当 \(x\in[0,0.5)\) 时，后半部分可以视为三次函数 \((1-2x)(1-x)(2-x)\) 与四次函数 \((2+x^2)^2\) 的乘积，利用导数的乘积运算法则可得后半部分多项式在该区间上单调递减，而前面的是单调递增的一次函数，可知 \(r'(x)\) 存在唯一零点且由于前面假设了内点处取到最大值，故该零点即是最大值点 \(x_0\) ，但是根据前面的分析可知： \(r'(x)(x-x_0)>0,\forall x\neq x_0\) ，这表明 \(x_0\) 是极小值点。故假设不成立。也就是说， \(q(x)\) 最大值只能在端点取到。分别带入 \(x=0,1\) 计算比较得知：\(x=1\) 时取到最大值 \(\dfrac{3\sqrt{3}}{16}\)
至此即说明了最大值在 \(\cos^2\theta_1=\dfrac{2x^2}{2+x^2}=\dfrac{2}{3},\sin\theta_3=\dfrac{\cos\theta_1}{\sqrt{2}}=\dfrac{\sqrt{3}}{3}\) 时取到，亦即圆锥轴线与立方体对角线共线的情形。

# 5. 对于给定的圆锥求其最小立方体问题（法二）

这个问题，也就是 \(h\) 取固定的值求边长何时有最小值，根据4.1的论述有：

\[
\min\limits_{\vec{n}} l(\vec{n},h)=\min\limits_{\vec{n}}\max\{2\sqrt{ 1-\gamma^2 },\sqrt{ 1-\alpha^2 }+h\alpha\}
\]

若能求出，则前面的问题也可以顺势而为。下面我们来具体看看情况如何。
由 \(2\sqrt{ 1-\gamma^2 }\) 关于 \(\gamma\) 的单调性可进一步转化上式为：

\[
\begin{aligned}
\min\limits_{\vec{n}} l(\vec{n},h)&=\min\limits_{\vec{n}}\max\{2\sqrt{ 1-\gamma^2 },\sqrt{ 1-\alpha^2 }+h\alpha\} \\
&=\min\limits_{\alpha}\min\limits_{\gamma}\max\{2\sqrt{ 1-\gamma^2 },\sqrt{ 1-\alpha^2 }+h\alpha\} \\
&= \min\limits_{\alpha}\max\{\min\limits_{\gamma}2\sqrt{ 1-\gamma^2 },\sqrt{ 1-\alpha^2 }+h\alpha\} \\
&=\min\limits_{\alpha}\max\{\sqrt{ 2+2\alpha^2 },\sqrt{ 1-\alpha^2 }+h\alpha\}
\end{aligned}
\]

容易验证函数 \(I_{h}(\alpha):=\sqrt{ 1-\alpha^2 }+h\alpha\) 为上凸函数，\(J_h(\alpha):=\sqrt{ 2+2\alpha^2 }\)为单调递增函数， \(K_{h}(\alpha):=I_{h}(\alpha)-J_{h}(\alpha)\) 为上凸函数，三者定义域为 \(\alpha\in\left[\frac{\sqrt{ 3 }}{3},1\right]\) 。
作如下分类讨论：
case.1. 当 \(h\ge2\) 时，\(K_{h}\left( \frac{\sqrt{ 3 }}{3} \right)=\frac{\sqrt{ 3 }}{3}h-\frac{2\sqrt{ 2 }}{\sqrt{ 3 }}> 0,K_{h}(1)=h-2\ge0\) ，结合凸性有 \(K_{h}(\alpha)\ge 0\) 恒成立 ，再结合 \(I_{h}(\alpha)\) 是单谷函数有：

\[
\min\limits_{\vec{n}} l(\vec{n},h)=\min\limits_{\alpha}\sqrt{ 1-\alpha^2 }+h\alpha=\min \left\{  I_{h}\left( \frac{\sqrt{ 3 }}{3} \right),I_{h}(1)  \right\}
\]

进一步比较 \(I_{h}\left( \frac{\sqrt{ 3 }}{3} \right),I_{h}(1)\) 大小：

\[
I_{h}\left( \frac{\sqrt{ 3 }}{3} \right)-I_{h}(1)=- \frac{3-\sqrt{ 3 }}{3} \left( h-\frac{\sqrt{ 2 }}{\sqrt{ 3 }-1}  \right)<0
\]

于是可得取最小值为 \(I_{h}\left( \frac{\sqrt{ 3 }}{3} \right)\)，亦即 \(\alpha=\beta=\gamma=\frac{\sqrt{ 3 }}{3}\) 时取最小值。
case.2. 当 \(h\le\sqrt{ 2 }\) 时，\(K_{h}(\alpha)\le 0 \iff h\le\dfrac{{\sqrt{ 2+2\alpha^2 }-\sqrt{ 1-\alpha^2 }}}{\alpha}\) ，又由于：

\[
\frac{\mathrm{d}}{d\alpha} \left(\dfrac{{\sqrt{ 2+2\alpha^2 }-\sqrt{ 1-\alpha^2 }}}{\alpha}\right)= \frac{1}{\alpha^2}\left( \frac{2}{\sqrt{ 2+2\alpha^2 }}+\frac{1}{\sqrt{ 1-\alpha^2 }} \right)>0
\]

故有 \(\dfrac{{\sqrt{ 2+2\alpha^2 }-\sqrt{ 1-\alpha^2 }}}{\alpha}\ge\sqrt{ 2 }\ge h\) ，也就有 \(K_{h}(\alpha)\le 0\) ，结合 \(J_{h}(\alpha)\) 单调递增可得：

\[
\min\limits_{\vec{n}} l(\vec{n},h)=\min\limits_{\alpha}J_{h}(\alpha)=J_{h}\left( \frac{\sqrt{ 3 }}{3} \right)
\]

亦即 \(\alpha=\beta=\gamma=\frac{\sqrt{ 3 }}{3}\) 时取最小值。
case.3. 当 \(h\in(\sqrt{ 2 },2)\) 时，\(K_{h}\left( \frac{\sqrt{ 3 }}{3} \right)>0,K_{h}(1)<0\) ，结合函数凸性可知存在点 \(\alpha_{0}\in(\frac{\sqrt{ 3 }}{3},1)\) 使得:

\[
\forall \alpha\ne \alpha_{0},(I_{h}(\alpha)-J_{h}(\alpha))(\alpha-\alpha_{0})<0,\qquad I_{h}(\alpha_{0})=J_{h}(\alpha_{0})
\]

结合 \(J_{h}(\alpha)\) 单调递增以及 \(I_{h}(\alpha)\) 是单谷函数可知：

\[
\min\limits_{\vec{n}} l(\vec{n},h)=\min \left\{  I_{h}\left( \frac{\sqrt{ 3 }}{3} \right),I_{h}( \alpha_{0})  \right\}
\]

来进一步计算上式：
由 \(I_{h}(\alpha_{0})=J_{h}(\alpha_{0})\) 可得： \(h=\dfrac{{\sqrt{ 2+2\alpha_{0}^2 }-\sqrt{ 1-\alpha_{0}^2 }}}{\alpha_{0}}\)  从而有：

\[
I_{h}( \alpha_{0})-I_{h}\left( \frac{\sqrt{ 3 }}{3} \right)=\frac{{\alpha_{0}\sqrt{ 6+6\alpha_{0}^2 }-\sqrt{ 2 }\alpha_{0}-\sqrt{ 2+2\alpha_{0}^2 }+\sqrt{ 1-\alpha_{0}^2 }}}{\sqrt{ 3 }\alpha_{0}}
\]

令

\[
u(x)={x\sqrt{ 6+6x^2 }-\sqrt{ 2 }x-\sqrt{ 2+2x^2 }+\sqrt{ 1-x^2 }}
\]

通过计算机可以算出 \(u(x)\ge0 , x\in\left[ \frac{\sqrt{ 3 }}{3},1 \right]\) ,故仍然应在 \(\alpha=\frac{\sqrt{ 3 }}{3}\)时取最小值。
但是，我怎么可以让一个必要的不等式没有手搓证明呢？

## 5.1. 手搓证明

即证明：

\[
u(x)={x\sqrt{ 6+6x^2 }-\sqrt{ 2 }x-\sqrt{ 2+2x^2 }+\sqrt{ 1-x^2 }}\ge 0,x\in\left[ \frac{\sqrt{ 3 }}{3},1 \right]
\]

令 \(x=\tan \xi,\xi\in\left[ \dfrac{\pi}{6}, \dfrac{\pi}{4} \right]\) ，于是问题转为：

\[
u(x)\ge 0 \iff U(\xi):=\sqrt{ \cos (2\xi) }-\left(\sqrt{ 2 }(1+\sin \xi)-\sqrt{ 6 }\tan \xi \right)\ge 0
\]

令：

\[
v(\xi)=\sqrt{ \cos (2\xi) }\quad,w(\xi)=\sqrt{ 2 }(1+\sin \xi)-\sqrt{ 6 }\tan \xi
\]

只须证：

\[
v(\xi)\ge w(\xi),\xi\in\left[ \frac{\pi}{6}, \frac{\pi}{4} \right]
\]

计算可得：

\[
\begin{aligned}
&v\left( \frac{\pi}{6} \right)= \frac{\sqrt{ 2 }}{2},v\left( \frac{\pi}{4} \right)=0 \\
&w\left( \frac{\pi}{6} \right)=\frac{\sqrt{ 2 }}{2},w\left( \frac{\pi}{4} \right)=1+\sqrt{ 2 }-\sqrt{ 6 }<0 \\
&v'(\xi)= - \frac{\sin(2\xi)}{\sqrt{ \cos (2\xi) }},v''(\xi)=-2\sqrt{ \cos(2\xi) }-\sin^2(2\xi)\cos^{ -3/2 }(2\xi)<0,\xi< \frac{\pi}{4} \\
&v'\left( \frac{\pi}{6} \right)=- \frac{\sqrt{ 6 }}{2} \\
&w'(\xi)=\sqrt{ 2 } \cos \xi-\sqrt{ 6 }\sec^2\xi<0,w''(\xi)=-\sqrt{ 2 }\sin \xi-2\sqrt{ 6 }\sec^2\xi \tan \xi<0 \\
&w'\left( \frac{\pi}{6} \right)=- \frac{5}{6}\sqrt{ 6 },w'\left( \frac{\pi}{4} \right)=1-2\sqrt{ 6 }
\end{aligned}
\]

可见 \(v(\xi),w(\xi)\) 同为上凸函数，其图像总在切线下方，割线上方，后续将该凸函数的几何性质和这两个函数的二阶导数性质以及统称为凸性。 \(w(\xi)\) 两端点各作一条切线 \(l_{1},l_{2}\) 则 \(w(\xi)\) 总在二者之下，即：

\[
\begin{aligned}
&l_{1}:y_{1}(\xi)=w'\left( \frac{\pi}{6} \right)\left( \xi- \frac{\pi}{6} \right)+w\left( \frac{\pi}{6} \right) \\
&l_{2}:y_{2}(\xi)=w'\left( \frac{\pi}{4} \right)\left( \xi-\frac{\pi}{4} \right)+w\left( \frac{\pi}{4} \right) \\
&w(\xi)\le \min\{y_{1}(\xi),y_{2}(\xi) \}
\end{aligned}
\]

计算可得：

\[
\begin{aligned}
&v'\left(\frac{\pi}{6}\right)> y_1'(\xi), 
v\left(\frac{\pi}{4}\right) < y_1\left(\frac{\pi}{4}\right), 
v\left(\frac{\pi}{6}\right) = y_1\left(\frac{\pi}{6}\right), \\
& \lim\limits_{\xi\to(\frac{\pi}{4})^{-}} v'(\xi)= -\infty, 
v'\left(\frac{\pi}{6}\right)> y_2'(\xi)
 = w'\left(\frac{\pi}{4}\right), 
v\left(\frac{\pi}{4}\right)> y_2\left(\frac{\pi}{4}\right).
\end{aligned}
\]


于是由凸性可知存在 \(\xi_{1},\xi_{2}\in\left( \dfrac{\pi}{6}, \dfrac{\pi}{4} \right)\) 使得：

\[
\begin{aligned}
&v(\xi_{1})=y_{1}(\xi_{1}),\quad v(\xi_{2})=y_{2}(\xi_{2})\\
&\left(v(\xi)-y_{1}(\xi)\right)(\xi-\xi_{1})<0,\xi\ne\xi_{1},\quad (v(\xi)-y_{2}(\xi))(\xi-\xi_{2})>0,\xi \ne\xi_{2}
\end{aligned}
\]

若有 \(\xi_{1}>\xi_{2}\) 则易证成立之。现来证明确实如此。
计算可得：

\[
\begin{aligned}
v\left(  \frac{2\pi}{9} \right)&=\sqrt{ \cos{\frac{4\pi}{9}} }=\sqrt{ \sin \frac{\pi}{18}  } >\sqrt{ \left( \frac{\pi}{18} \right)- \frac{1}{6}\left( \frac{\pi}{18} \right)^3 } \\
&>\sqrt{ \frac{\pi}{18} -\frac{1}{6}\left( \frac{2}{9} \right)^3 }=\sqrt{ \frac{\pi}{18}-\frac{4}{2187} }>\sqrt{ \frac{1}{6} } > \frac{2}{5}\\
y_{1}\left( \frac{2\pi}{9} \right)&= - \frac{5\sqrt{ 6 }}{108}\pi+\frac{\sqrt{ 2 }}{2}<- \frac{5\sqrt{ 6 }}{36}+\frac{\sqrt{ 2 }}{2}< \frac{2}{5}\\
y_{2}\left( \frac{2\pi}{9} \right)&=\frac{2\sqrt{ 6 }-1}{36}\pi+1+\sqrt{ 2 }-\sqrt{ 6 }  \\
&< \frac{{2\sqrt{ 6 }-1}}{9}+1+\sqrt{ 2 }-\sqrt{ 6 }< \frac{2}{5}
\end{aligned}
\]

因此必有： \(\xi_{2}< \dfrac{2\pi}{9} < \xi_{1}\)
综上所述，对于固定形状的圆锥，包含它的最小立方体一定满足其对角线与圆锥轴线共线。