
import { JSXInternal } from "preact/src/jsx";
import { JSX } from "./components";

declare module "preact/src/jsx" {
  namespace JSXInternal {
    interface IntrinsicElements {
      
      "crowdsource-manager": Omit<JSX.SolutionsCrowdsourceManager, "onSelectionChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsCrowdsourceManagerElement> & {
        "onselectionChanged"?: (event: CustomEvent<any>) => void;
      };
    }
  }
}
  