import React, { FunctionComponent } from "react";
import { Navigation } from "./src/presentation/router/Navigation";
import { SafeAreaProvider } from "react-native-safe-area-context";
import ThemeProvider from "./src/infrastructure/contexts/ThemeContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const App: FunctionComponent = (): React.JSX.Element => {

    const queryClient = new QueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider>
                <SafeAreaProvider>
                    <Navigation />
                </SafeAreaProvider>
            </ThemeProvider>
        </QueryClientProvider>
    );
};

export default App;
