import { projects } from './data'

export type ProjectId = keyof typeof projects
type Entry = { title: string; body: string; cover?: boolean; source?: boolean }
type Folder = { name: string; summary: string; files: Entry[] }

export const archives: Record<ProjectId, Folder[]> = {
  jingbao: [
    { name: '基础资料', summary: projects.jingbao.summary, files: [
      { title: '项目介绍', body: '把水倒进沙坑，再挖开一条缝。沙粒会落下，水会沿着刚挖出的缺口流走。晶胞里，组成世界的小格子叫作元胞，每一格都可以有自己的材料和状态。', cover: true },
      { title: '设计思路', body: '我想让法术直接作用在构成地形的材料上。水既是会流动的障碍，也是可以变成桥的原料。这样一来，玩家改变地形的过程本身就能变成解谜的一部分。' },
    ] },
    { name: '元胞模拟', summary: '沙子、水和岩石共用一张网格，各自遵循不同的运动规则。', files: [
      { title: '一格水的去向', body: '水从高处落下，碰到挡路的岩石就沿两边铺开。看一眼静止的水面，很难猜出它下一步会去哪儿。移走水池底部的一格岩石，整个水池的流向都会改变。' },
      { title: '区块休眠', body: '一片已经沉到底的沙堆，下一帧往往还是原来的样子。静止的区块可以暂时休眠，让引擎把时间花在还在流动、坍落或发生变化的区域。' },
    ] },
    { name: '术式工坊', summary: '从直接编辑地形，到用自己编排的法术改变它。', files: [
      { title: '编辑与战斗', body: '主沙盒里的编辑和战斗共享一个连续的世界。在编辑模式里用笔刷画出地形，切回战斗模式就能在同一处试验法术，观察材料如何回应。' },
      { title: '织桥练习场', body: '把视线从整个世界缩小到一段断崖。在这个独立练习场里，可以反复试验一滴水落在哪里、何时将它冻成冰，直到两岸之间的空隙被一点点填满。' },
    ] },
    { name: '开发档案', summary: 'Rust、Bevy 与 Python 分别承担哪些工作？', files: [
      { title: '脚本与热重载', body: 'Rust 和 Bevy 负责模拟与画面，Python 处理脚本逻辑。调整 scripts/elements/ 里的元素规则后，可以按 F5 重新加载，观察改动对沙盒的影响。' },
      { title: '源码入口', body: '打开晶胞的 GitHub 仓库，查看项目说明、运行方式和当前实现。', source:true },
    ] },
  ],
  shapez: [
    { name: '基础资料', summary: projects.shapez.summary, files: [
      { title: '项目介绍', body: '这是我为开源游戏 shapez.io 做的非官方鸿蒙触控适配。想象一下，只用手指就能从矿点拉出一条传送带，经过加工建筑，把图形送到中心。', cover:true },
      { title: '第一条生产线', body: '先找到需要的形状，放好开采器，再接一段传送带。等到中心要求的形状需要切割、染色和叠加时，怎么给不同的线路留出空间，就成了新的问题。' },
    ] },
    { name: '触控交互', summary: '把鼠标和键盘上的操作，重新安排到一块触摸屏上。', files: [
      { title: '铺设传送带', body: '选中建造工具后，按住并拖动手指就能连续铺设。与逐格点按相比，一次连续的手势更接近在纸上画出一条生产线。' },
      { title: '地图与工具', body: '退出工具后，单指拖动可以平移地图，双指可以缩放。旋转、切换、取消集中在屏幕右侧，方便在摆放建筑时快速调整方向。' },
    ] },
    { name: '鸿蒙运行', summary: '在 HarmonyOS 中承载游戏及触控逻辑。', files: [
      { title: '应用结构', body: '鸿蒙应用使用 ArkTS 和 ArkWeb。ArkWeb 加载随应用打包的本地网页资源，触控界面和交互逻辑主要由 JavaScript 与 CSS 实现。' },
      { title: '存档位置', body: '浏览器和鸿蒙应用分别保存自己的进度。在浏览器测试过一条生产线，再回到应用里，看到的仍然是应用自己的存档。两边不会自动同步。' },
    ] },
    { name: '开发档案', summary: '适配工程、构建脚本和上游项目。', files: [
      { title: '原作与适配', body: 'shapez.io 是流水线玩法的来源。这个个人学习项目聚焦在触摸操作和鸿蒙环境的适配上，方便在手机上搭建自己的生产线。' },
      { title: '源码入口', body: '适配工程保存在 jingbao 仓库的 shapez-harmony 目录，里面有构建脚本和适配说明。', source:true },
    ] },
  ],
}
