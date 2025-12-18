import { createBrowserRouter } from "react-router-dom";
import Template from "../layouts/Template";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Template />,
        children: [
            {
                index: true,
                lazy: async () => {
                    const module = await import("../pages/Home")

                    return {Component: module.default}
                }
            },
            {
                path: '/products/:id',
                lazy: async () => {
                    const module = await import("../components/ProductDetail")

                    return {Component: module.default}
                }
            }
        ]
    }
])

export default router;