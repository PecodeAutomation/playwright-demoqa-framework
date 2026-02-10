import { PageHolder } from "./AbstractClasses";

import { AlertsFrameWindowsNavigationService } from "../services/AlertsFrameWindowsNavigationService";
import { ElementsNavigationService } from "../services/ElementsNavigationService";
import { FormsNavigationService } from "../services/FormsNavigationService";
import { WidgetsNavigationService } from "../services/WidgetsNavigationService";

import { BrowserWindowsPage } from "../pages/alertsFrameWindows/BrowserWindowsPage";
import { AlertsPage } from "../pages/alertsFrameWindows/AlertsPage";
import { FramesPage } from "../pages/alertsFrameWindows/FramesPage";
import { NestedFramesPage } from "../pages/alertsFrameWindows/NestedFramesPage";
import { ModalDialogsPage } from "../pages/alertsFrameWindows/ModalDialogsPage";

import { TextBoxPage } from "../pages/elements/TextBoxPage";
import { CheckBoxPage } from "../pages/elements/CheckBoxPage";
import { RadioButtonPage } from "../pages/elements/RadioButtonPage";
import { WebTablesPage } from "../pages/elements/WebTablesPage";
import { ButtonsPage } from "../pages/elements/ButtonsPage";
import { LinksPage } from "../pages/elements/LinksPage";
import { BrokenLinksImagesPage } from "../pages/elements/BrokenLinksImagesPage";
import { UploadDownloadPage } from "../pages/elements/UploadDownloadPage";
import { DynamicPropertiesPage } from "../pages/elements/DynamicPropertiesPage";

import { PracticeFormPage } from "../pages/forms/PracticeFormPage";

import { AccordianPage } from "../pages/widgets/AccordianPage";
import { AutoCompletePage } from "../pages/widgets/AutoCompletePage";
import { DatePickerPage } from "../pages/widgets/DatePickerPage";
import { SliderPage } from "../pages/widgets/SliderPage";
import { ProgressBarPage } from "../pages/widgets/ProgressBarPage";
import { TabsPage } from "../pages/widgets/TabsPage";
import { ToolTipsPage } from "../pages/widgets/ToolTipsPage";
import { MenuPage } from "../pages/widgets/MenuPage";
import { SelectMenuPage } from "../pages/widgets/SelectMenuPage";

export class Application extends PageHolder {
  [x: string]: any;

  public alertsFrameWindowsNavigationService = new AlertsFrameWindowsNavigationService(this.page);
  public elementsNavigationService = new ElementsNavigationService(this.page);
  public formsNavigationService = new FormsNavigationService(this.page);
  public widgetsNavigationService = new WidgetsNavigationService(this.page);

  public browserWindowsPage = new BrowserWindowsPage(this.page);
  public alertsPage = new AlertsPage(this.page);
  public framesPage = new FramesPage(this.page);
  public nestedFramesPage = new NestedFramesPage(this.page);
  public modalDialogsPage = new ModalDialogsPage(this.page);

  public textBoxPage = new TextBoxPage(this.page);
  public checkBoxPage = new CheckBoxPage(this.page);
  public radioButtonPage = new RadioButtonPage(this.page);
  public webTablesPage = new WebTablesPage(this.page);
  public buttonsPage = new ButtonsPage(this.page);
  public linksPage = new LinksPage(this.page);
  public brokenLinksImagesPage = new BrokenLinksImagesPage(this.page);
  public uploadDownloadPage = new UploadDownloadPage(this.page);
  public dynamicPropertiesPage = new DynamicPropertiesPage(this.page);

  public practiceFormPage = new PracticeFormPage(this.page);

  public accordianPage = new AccordianPage(this.page);
  public autoCompletePage = new AutoCompletePage(this.page);
  public datePickerPage = new DatePickerPage(this.page);
  public sliderPage = new SliderPage(this.page);
  public progressBarPage = new ProgressBarPage(this.page);
  public tabsPage = new TabsPage(this.page);
  public toolTipsPage = new ToolTipsPage(this.page);
  public menuPage = new MenuPage(this.page);
  public selectMenuPage = new SelectMenuPage(this.page);
}
