/* eslint-disable @typescript-eslint/no-require-imports */
declare module "*.svg?react" {
  import React = require("react");

  const src: React.FC<React.SVGProps<SVGSVGElement>>;
  export default src;
}
