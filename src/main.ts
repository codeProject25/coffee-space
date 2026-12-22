import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/manrope/300.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/courier-prime/400.css";
import "./styles/main.css";

import { initMobileMenu } from "./modules/mobile-menu";
import { initOfferForm } from "./modules/offer-form";
import { initStage } from "./modules/stage";
import { initSectionBg } from "./modules/section-bg";
import { initReveal } from "./modules/reveal";

initMobileMenu();
initOfferForm();
initStage();
initSectionBg();
initReveal();
