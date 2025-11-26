import { Authenticated, GitHubBanner, Refine, WelcomePage } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import { useNotificationProvider } from "@refinedev/antd";
import "@refinedev/antd/dist/reset.css";

import { authProvider, dataProvider,liveProvider } from "./providers";
import routerProvider, {
  CatchAllNavigate,
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { App as AntdApp} from "antd";
import {Home,ForgotPassword,Login,Register} from './pages/'
import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import Layout from "./Components/layout";
import { resources } from "./config/resources";

function App() {
  return (
    <BrowserRouter>
      <GitHubBanner />
      <RefineKbarProvider>
          <AntdApp>
            <DevtoolsProvider>
              <Refine
                 dataProvider={dataProvider}
                 liveProvider={liveProvider}
                 authProvider={authProvider}
                notificationProvider={useNotificationProvider}
                routerProvider={routerProvider}
                resources={resources}
                options={{
                  syncWithLocation: true,
                  warnWhenUnsavedChanges: true,
                  projectId: "4gUnYT-mqK4fL-636yob",
                  liveMode: "auto",
                }}
              >
                <Routes>
                 
                  
                   <Route path="/forgotpassword" element={<ForgotPassword />} />
                   <Route path="/Login" element={<Login />} />
                   <Route path="Register" element={<Register />} />

                   <Route
                      element={
                      <Authenticated
                        key="authenticated-layout"
                        fallback={<CatchAllNavigate to="/login" />}
                        >
                          <Layout>
                          <Outlet />
                        </Layout>
                        </Authenticated>
                      }>
                        <Route index element={<Home />} />
                   </Route>
                </Routes>
                <RefineKbar />
                <UnsavedChangesNotifier />
                <DocumentTitleHandler />
              </Refine>
              <DevtoolsPanel />
            </DevtoolsProvider>
          </AntdApp>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
