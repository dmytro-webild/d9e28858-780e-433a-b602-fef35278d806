/* eslint-disable @typescript-eslint/no-explicit-any */

declare namespace Matter {
  type Body = any;
  type Constraint = any;
  type Composite = any;
  type Engine = any;
  type Mouse = any;
  type MouseConstraint = any;
  type Render = any;
  type Runner = any;
  type Bodies = any;
  type World = any;
  type Events = any;
}

declare module "matter-js" {
  const Matter: any;
  export default Matter;
  export const Body: any;
  export const Composite: any;
  export const Engine: any;
  export const Mouse: any;
  export const MouseConstraint: any;
  export const Render: any;
  export const Runner: any;
  export const Bodies: any;
  export const Constraint: any;
  export const World: any;
  export const Events: any;
}

declare module "maplibre-gl" {
  export const Map: any;
  export const Marker: any;
  export const NavigationControl: any;
  export const Popup: any;
  export const setWorkerUrl: any;
  export type Map = any;
  export type StyleSpecification = any;
  const maplibregl: any;
  export default maplibregl;
}
