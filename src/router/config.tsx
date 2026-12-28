import type { RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/home/page";
import Services from "@/pages/services/page";
import Gallery from "@/pages/gallery/page";
import Contact from "@/pages/contact/page";
import Blog from "@/pages/blog/page";
import RepipePost from "@/pages/blog/when-to-repipe-a-house/page";
import SewerLineWarningSignsPost from "@/pages/blog/sewer-line-warning-signs/page";
import LowWaterPressurePost from "@/pages/blog/low-water-pressure-causes/page";
import PreventFrozenPipesPost from "@/pages/blog/prevent-frozen-pipes/page";
import MainWaterShutOffValvePost from "@/pages/blog/main-water-shut-off-valve/page";
import WaterHeaterRepairOrReplacePost from "@/pages/blog/water-heater-repair-or-replace/page";
import RunningToiletPost from "@/pages/blog/running-toilet-repair-anne-arundel/page";
import CommercialMaintenancePost from "@/pages/blog/commercial-plumbing-maintenance-anne-arundel/page";
import WaterBillPost from "@/pages/blog/why-is-my-water-bill-high-anne-arundel-county/page";
import WhatNotToFlushPost from "@/pages/blog/what-not-to-flush-down-the-drain/page";
import DrainsAndSewerLines from "@/pages/drains-and-sewer-lines/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "/gallery",
    element: <Gallery />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/when-to-repipe-a-house",
    element: <RepipePost />,
  },
  {
    path: "/blog/sewer-line-warning-signs",
    element: <SewerLineWarningSignsPost />,
  },
  {
    path: "/blog/low-water-pressure-causes",
    element: <LowWaterPressurePost />,
  },
  {
    path: "/blog/prevent-frozen-pipes",
    element: <PreventFrozenPipesPost />,
  },
  {
    path: "/blog/main-water-shut-off-valve",
    element: <MainWaterShutOffValvePost />,
  },
  {
    path: "/blog/water-heater-repair-or-replace",
    element: <WaterHeaterRepairOrReplacePost />,
  },
  {
    path: "/blog/running-toilet-repair-anne-arundel",
    element: <RunningToiletPost />,
  },
  {
    path: "/blog/commercial-plumbing-maintenance-anne-arundel",
    element: <CommercialMaintenancePost />,
  },
  {
    path: "/blog/why-is-my-water-bill-high-anne-arundel-county",
    element: <WaterBillPost />,
  },
  {
    path: "/blog/what-not-to-flush-down-the-drain",
    element: <WhatNotToFlushPost />,
  },
  {
    path: "/drains-and-sewer-lines",
    element: <DrainsAndSewerLines />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;