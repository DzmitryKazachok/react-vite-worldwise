import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { CitiesProvider } from "./contexts/CitiesContext";
import { AuthProvider } from "./contexts/FakeAuthContext";
import ProtectedRoute from "./pages/ProtectedRoute";

// import Homepage from "./pages/Homepage";
// import Pricing from "./pages/Pricing";
// import Product from "./pages/Product";
// import Login from "./pages/Login";
// import AppLayout from "./pages/AppLayout";
// import PageNotFound from "./pages/PageNotFound";

// dist/assets/index-CZrVQ_19.css   31.25 kB │ gzip:   5.20 kB
// dist/assets/index-CKKdW9GJ.js   581.69 kB │ gzip: 171.53 kB

import CityList from "./components/CityList";
import CountryList from "./components/CountryList";
import City from "./components/City";
import Form from "./components/Form";
import SpinnerFullPage from "./components/SpinnerFullPage";

const Homepage = lazy(() => import("./pages/Homepage"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Product = lazy(() => import("./pages/Product"));
const Login = lazy(() => import("./pages/Login"));
const AppLayout = lazy(() => import("./pages/AppLayout"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));

// dist/index.html                           0.48 kB │ gzip:   0.31 kB
// dist/assets/Logo-BYigXoGP.css             0.03 kB │ gzip:   0.05 kB
// dist/assets/Login-B5O0XBJ4.css            0.35 kB │ gzip:   0.22 kB
// dist/assets/Product-ftt4lYil.css          0.47 kB │ gzip:   0.27 kB
// dist/assets/Homepage-BF1FFOER.css         0.49 kB │ gzip:   0.29 kB
// dist/assets/PageNav-CcPXYRy9.css          0.51 kB │ gzip:   0.28 kB
// dist/assets/AppLayout-BCDQvM-C.css        1.91 kB │ gzip:   0.70 kB
// dist/assets/index-C2y8BN9W.css           27.60 kB │ gzip:   4.52 kB
// dist/assets/Product.module-Be8LLB42.js    0.06 kB │ gzip:   0.07 kB
// dist/assets/PageNotFound-Cys7MWY7.js      0.15 kB │ gzip:   0.15 kB
// dist/assets/Logo-HE4dnLiA.js              0.21 kB │ gzip:   0.20 kB
// dist/assets/PageNav-DHC_HmS-.js           0.49 kB │ gzip:   0.27 kB
// dist/assets/Pricing-BqPXPMM5.js           0.65 kB │ gzip:   0.42 kB
// dist/assets/Homepage-C129FZqS.js          0.67 kB │ gzip:   0.42 kB
// dist/assets/Product-C_duFwv9.js           0.86 kB │ gzip:   0.49 kB
// dist/assets/Login-BB7QuVLx.js             1.05 kB │ gzip:   0.56 kB
// dist/assets/AppLayout-BYJHZjYA.js       156.69 kB │ gzip:  46.07 kB
// dist/assets/index-CSi6LHmN.js           422.73 kB │ gzip: 124.82 kB

export default function App() {
  return (
    <AuthProvider>
      <CitiesProvider>
        <BrowserRouter>
          <Suspense fallback={<SpinnerFullPage />}>
            <Routes>
              <Route index element={<Homepage />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="product" element={<Product />} />
              <Route path="login" element={<Login />} />
              <Route
                path="app"
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate replace to="cities" />} />
                <Route path="cities" element={<CityList />} />
                <Route path="cities/:id" element={<City />} />
                <Route path="countries" element={<CountryList />} />
                <Route path="form" element={<Form />} />
              </Route>
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </CitiesProvider>
    </AuthProvider>
  );
}
