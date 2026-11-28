/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import About from './pages/About';
import AssociatedOperation from './pages/AssociatedOperation';
import Contact from './pages/Contact';
import ExecutiveDirectorMessage from './pages/ExecutiveDirectorMessage';
import GlobalNetworks from './pages/GlobalNetworks';
import Home from './pages/Home';
import ImageGalleryPage from './pages/ImageGalleryPage';
import Management from './pages/Management';
import Products from './pages/Products';
import ProductsAluminium from './pages/ProductsAluminium';
import ProductsAluminiumAlloys from './pages/ProductsAluminiumAlloys';
import ProductsAluminiumIngots from './pages/ProductsAluminiumIngots';
import ProductsAluminiumWheels from './pages/ProductsAluminiumWheels';
import ProductsAluminiumWireRod from './pages/ProductsAluminiumWireRod';
import ProductsBrass from './pages/ProductsBrass';
import ProductsBrassAlloys from './pages/ProductsBrassAlloys';
import ProductsBrassCopperMix from './pages/ProductsBrassCopperMix';
import ProductsBrassIngots from './pages/ProductsBrassIngots';
import ProductsCR from './pages/ProductsCR';
import ProductsCRBundle from './pages/ProductsCRBundle';
import ProductsCRCoils from './pages/ProductsCRCoils';
import ProductsCRCornerCutting from './pages/ProductsCRCornerCutting';
import ProductsCRPunching from './pages/ProductsCRPunching';
import ProductsCRSheets from './pages/ProductsCRSheets';
import ProductsCastIronBorings from './pages/ProductsCastIronBorings';
import ProductsCleanAluminiumExtrusion from './pages/ProductsCleanAluminiumExtrusion';
import ProductsCoal from './pages/ProductsCoal';
import ProductsCopper from './pages/ProductsCopper';
import ProductsCopperCathodes from './pages/ProductsCopperCathodes';
import ProductsCopperWireScrap from './pages/ProductsCopperWireScrap';
import ProductsCoverSheets from './pages/ProductsCoverSheets';
import ProductsDeformedBars from './pages/ProductsDeformedBars';
import ProductsEGCutSheets from './pages/ProductsEGCutSheets';
import ProductsEGSheets from './pages/ProductsEGSheets';
import ProductsElectroGalvanizedCoils from './pages/ProductsElectroGalvanizedCoils';
import ProductsEndPlates from './pages/ProductsEndPlates';
import ProductsFerrous from './pages/ProductsFerrous';
import ProductsFlat from './pages/ProductsFlat';
import ProductsFoundry from './pages/ProductsFoundry';
import ProductsFoundryPigIron from './pages/ProductsFoundryPigIron';
import ProductsGICoils from './pages/ProductsGICoils';
import ProductsGalvalumeCoils from './pages/ProductsGalvalumeCoils';
import ProductsGalvanizedCoils from './pages/ProductsGalvanizedCoils';
import ProductsGalvannealCoils from './pages/ProductsGalvannealCoils';
import ProductsGranules from './pages/ProductsGranules';
import ProductsHBeams from './pages/ProductsHBeams';
import ProductsHDPE from './pages/ProductsHDPE';
import ProductsHMS from './pages/ProductsHMS';
import ProductsHR from './pages/ProductsHR';
import ProductsHRCoils from './pages/ProductsHRCoils';
import ProductsHRPO from './pages/ProductsHRPO';
import ProductsHRSheets from './pages/ProductsHRSheets';
import ProductsHalfMoonPipes from './pages/ProductsHalfMoonPipes';
import ProductsIronOre from './pages/ProductsIronOre';
import ProductsIronOreFines from './pages/ProductsIronOreFines';
import ProductsIronOreLumps from './pages/ProductsIronOreLumps';
import ProductsLDPE from './pages/ProductsLDPE';
import ProductsLeadIngots from './pages/ProductsLeadIngots';
import ProductsLeadScrap from './pages/ProductsLeadScrap';
import ProductsLong from './pages/ProductsLong';
import ProductsMSBillets from './pages/ProductsMSBillets';
import ProductsMSGalvanizedPipes from './pages/ProductsMSGalvanizedPipes';
import ProductsMSPipes from './pages/ProductsMSPipes';
import ProductsMSTurnings from './pages/ProductsMSTurnings';
import ProductsMetals from './pages/ProductsMetals';
import ProductsMillScale from './pages/ProductsMillScale';
import ProductsMillScaleProduct from './pages/ProductsMillScaleProduct';
import ProductsMinerals from './pages/ProductsMinerals';
import ProductsMixCopperScrap from './pages/ProductsMixCopperScrap';
import ProductsMixSSScrap from './pages/ProductsMixSSScrap';
import ProductsNickelCathodes from './pages/ProductsNickelCathodes';
import ProductsNonFerrous from './pages/ProductsNonFerrous';
import ProductsOthers from './pages/ProductsOthers';
import ProductsPNS from './pages/ProductsPNS';
import ProductsPP from './pages/ProductsPP';
import ProductsPigIron from './pages/ProductsPigIron';
import ProductsPipes from './pages/ProductsPipes';
import ProductsPlastics from './pages/ProductsPlastics';
import ProductsPrime from './pages/ProductsPrime';
import ProductsProcessedSkull from './pages/ProductsProcessedSkull';
import ProductsRerollableScrap from './pages/ProductsRerollableScrap';
import ProductsRice from './pages/ProductsRice';
import ProductsSS201 from './pages/ProductsSS201';
import ProductsSS304316 from './pages/ProductsSS304316';
import ProductsSS430410 from './pages/ProductsSS430410';
import ProductsSSCoils from './pages/ProductsSSCoils';
import ProductsSSPipes from './pages/ProductsSSPipes';
import ProductsSSScrap from './pages/ProductsSSScrap';
import ProductsSSSheets from './pages/ProductsSSSheets';
import ProductsSSSolid from './pages/ProductsSSSolid';
import ProductsSSTurnings from './pages/ProductsSSTurnings';
import ProductsScrap from './pages/ProductsScrap';
import ProductsScrapFerrous from './pages/ProductsScrapFerrous';
import ProductsScrapNonFerrous from './pages/ProductsScrapNonFerrous';
import ProductsSeamlessPipes from './pages/ProductsSeamlessPipes';
import ProductsSecondary from './pages/ProductsSecondary';
import ProductsSecondaryAluminiumIngots from './pages/ProductsSecondaryAluminiumIngots';
import ProductsSecondaryFerrous from './pages/ProductsSecondaryFerrous';
import ProductsSecondaryLeadIngots from './pages/ProductsSecondaryLeadIngots';
import ProductsSecondaryNonFerrous from './pages/ProductsSecondaryNonFerrous';
import ProductsSecondaryPigIron from './pages/ProductsSecondaryPigIron';
import ProductsSecondarySSCoils from './pages/ProductsSecondarySSCoils';
import ProductsShreddedScrap from './pages/ProductsShreddedScrap';
import ProductsSidePlateCuttings from './pages/ProductsSidePlateCuttings';
import ProductsSiliconCoils from './pages/ProductsSiliconCoils';
import ProductsSkull from './pages/ProductsSkull';
import ProductsSoftCommodities from './pages/ProductsSoftCommodities';
import ProductsSteel from './pages/ProductsSteel';
import ProductsSteelBillets from './pages/ProductsSteelBillets';
import ProductsUBCScrap from './pages/ProductsUBCScrap';
import ProductsSteelSlabs from './pages/ProductsSteelSlabs';
import ProductsTinplateBundles from './pages/ProductsTinplateBundles';
import ProductsTinplateCoils from './pages/ProductsTinplateCoils';
import ProductsTinplateSheets from './pages/ProductsTinplateSheets';
import ProductsTyreWireBundles from './pages/ProductsTyreWireBundles';
import ProductsUsedTyres from './pages/ProductsUsedTyres';
import ProductsWireRods from './pages/ProductsWireRods';
import VisionMission from './pages/VisionMission';
import __Layout from './Layout.jsx';


export const PAGES = {
    "About": About,
    "AssociatedOperation": AssociatedOperation,
    "Contact": Contact,
    "ExecutiveDirectorMessage": ExecutiveDirectorMessage,
    "GlobalNetworks": GlobalNetworks,
    "Home": Home,
    "ImageGalleryPage": ImageGalleryPage,
    "Management": Management,
    "Products": Products,
    "ProductsAluminium": ProductsAluminium,
    "ProductsAluminiumAlloys": ProductsAluminiumAlloys,
    "ProductsAluminiumIngots": ProductsAluminiumIngots,
    "ProductsAluminiumWheels": ProductsAluminiumWheels,
    "ProductsAluminiumWireRod": ProductsAluminiumWireRod,
    "ProductsBrass": ProductsBrass,
    "ProductsBrassAlloys": ProductsBrassAlloys,
    "ProductsBrassCopperMix": ProductsBrassCopperMix,
    "ProductsBrassIngots": ProductsBrassIngots,
    "ProductsCR": ProductsCR,
    "ProductsCRBundle": ProductsCRBundle,
    "ProductsCRCoils": ProductsCRCoils,
    "ProductsCRCornerCutting": ProductsCRCornerCutting,
    "ProductsCRPunching": ProductsCRPunching,
    "ProductsCRSheets": ProductsCRSheets,
    "ProductsCastIronBorings": ProductsCastIronBorings,
    "ProductsCleanAluminiumExtrusion": ProductsCleanAluminiumExtrusion,
    "ProductsCoal": ProductsCoal,
    "ProductsCopper": ProductsCopper,
    "ProductsCopperCathodes": ProductsCopperCathodes,
    "ProductsCopperWireScrap": ProductsCopperWireScrap,
    "ProductsCoverSheets": ProductsCoverSheets,
    "ProductsDeformedBars": ProductsDeformedBars,
    "ProductsEGCutSheets": ProductsEGCutSheets,
    "ProductsEGSheets": ProductsEGSheets,
    "ProductsElectroGalvanizedCoils": ProductsElectroGalvanizedCoils,
    "ProductsEndPlates": ProductsEndPlates,
    "ProductsFerrous": ProductsFerrous,
    "ProductsFlat": ProductsFlat,
    "ProductsFoundry": ProductsFoundry,
    "ProductsFoundryPigIron": ProductsFoundryPigIron,
    "ProductsGICoils": ProductsGICoils,
    "ProductsGalvalumeCoils": ProductsGalvalumeCoils,
    "ProductsGalvanizedCoils": ProductsGalvanizedCoils,
    "ProductsGalvannealCoils": ProductsGalvannealCoils,
    "ProductsGranules": ProductsGranules,
    "ProductsHBeams": ProductsHBeams,
    "ProductsHDPE": ProductsHDPE,
    "ProductsHMS": ProductsHMS,
    "ProductsHR": ProductsHR,
    "ProductsHRCoils": ProductsHRCoils,
    "ProductsHRPO": ProductsHRPO,
    "ProductsHRSheets": ProductsHRSheets,
    "ProductsHalfMoonPipes": ProductsHalfMoonPipes,
    "ProductsIronOre": ProductsIronOre,
    "ProductsIronOreFines": ProductsIronOreFines,
    "ProductsIronOreLumps": ProductsIronOreLumps,
    "ProductsLDPE": ProductsLDPE,
    "ProductsLeadIngots": ProductsLeadIngots,
    "ProductsLeadScrap": ProductsLeadScrap,
    "ProductsLong": ProductsLong,
    "ProductsMSBillets": ProductsMSBillets,
    "ProductsMSGalvanizedPipes": ProductsMSGalvanizedPipes,
    "ProductsMSPipes": ProductsMSPipes,
    "ProductsMSTurnings": ProductsMSTurnings,
    "ProductsMetals": ProductsMetals,
    "ProductsMillScale": ProductsMillScale,
    "ProductsMillScaleProduct": ProductsMillScaleProduct,
    "ProductsMinerals": ProductsMinerals,
    "ProductsMixCopperScrap": ProductsMixCopperScrap,
    "ProductsMixSSScrap": ProductsMixSSScrap,
    "ProductsNickelCathodes": ProductsNickelCathodes,
    "ProductsNonFerrous": ProductsNonFerrous,
    "ProductsOthers": ProductsOthers,
    "ProductsPNS": ProductsPNS,
    "ProductsPP": ProductsPP,
    "ProductsPigIron": ProductsPigIron,
    "ProductsPipes": ProductsPipes,
    "ProductsPlastics": ProductsPlastics,
    "ProductsPrime": ProductsPrime,
    "ProductsProcessedSkull": ProductsProcessedSkull,
    "ProductsRerollableScrap": ProductsRerollableScrap,
    "ProductsRice": ProductsRice,
    "ProductsSS201": ProductsSS201,
    "ProductsSS304316": ProductsSS304316,
    "ProductsSS430410": ProductsSS430410,
    "ProductsSSCoils": ProductsSSCoils,
    "ProductsSSPipes": ProductsSSPipes,
    "ProductsSSScrap": ProductsSSScrap,
    "ProductsSSSheets": ProductsSSSheets,
    "ProductsSSSolid": ProductsSSSolid,
    "ProductsSSTurnings": ProductsSSTurnings,
    "ProductsScrap": ProductsScrap,
    "ProductsScrapFerrous": ProductsScrapFerrous,
    "ProductsScrapNonFerrous": ProductsScrapNonFerrous,
    "ProductsSeamlessPipes": ProductsSeamlessPipes,
    "ProductsSecondary": ProductsSecondary,
    "ProductsSecondaryAluminiumIngots": ProductsSecondaryAluminiumIngots,
    "ProductsSecondaryFerrous": ProductsSecondaryFerrous,
    "ProductsSecondaryLeadIngots": ProductsSecondaryLeadIngots,
    "ProductsSecondaryNonFerrous": ProductsSecondaryNonFerrous,
    "ProductsSecondaryPigIron": ProductsSecondaryPigIron,
    "ProductsSecondarySSCoils": ProductsSecondarySSCoils,
    "ProductsShreddedScrap": ProductsShreddedScrap,
    "ProductsSidePlateCuttings": ProductsSidePlateCuttings,
    "ProductsSiliconCoils": ProductsSiliconCoils,
    "ProductsSkull": ProductsSkull,
    "ProductsSoftCommodities": ProductsSoftCommodities,
    "ProductsSteel": ProductsSteel,
    "ProductsSteelBillets": ProductsSteelBillets,
    "ProductsUBCScrap": ProductsUBCScrap,
    "ProductsSteelSlabs": ProductsSteelSlabs,
    "ProductsTinplateBundles": ProductsTinplateBundles,
    "ProductsTinplateCoils": ProductsTinplateCoils,
    "ProductsTinplateSheets": ProductsTinplateSheets,
    "ProductsTyreWireBundles": ProductsTyreWireBundles,
    "ProductsUsedTyres": ProductsUsedTyres,
    "ProductsWireRods": ProductsWireRods,
    "VisionMission": VisionMission,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};