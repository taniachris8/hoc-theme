import React from "react";
import type { ThemeType } from "../types";

type withThemeProps = {
    theme: ThemeType;
}

export function withTheme<P>(
  WrappedComponent: React.ComponentType<P & withThemeProps>
) {

    const ComponentWithTheme = (props: P & withThemeProps) => {
      return <WrappedComponent {...props} />;
    };

    ComponentWithTheme.displayName =
      WrappedComponent.displayName || WrappedComponent.name || "Component";
    
    return ComponentWithTheme;
}
