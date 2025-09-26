import React from "react";
import { lazy, Suspense } from "react";
import { useRoutes } from "react-router-dom";
import AdminLayout from "../Common/SidebarLayout";



const Loader = (Component) => (props) =>
(
  <Suspense fallback={<div>Loading...</div>}>
    <Component {...props} />
  </Suspense>
);


 const Dashboard = Loader(lazy(() => import("../Component/AdminDashboard/Dashboard")));
 const Properties = Loader(lazy(() => import("../Component/Properties/PropertyList")));
 const Projects = Loader(lazy(() => import("../Component/Projects/ProjectList")));
 const Enquiries = Loader(lazy(() => import("../Component/Enquiries/EnquiryList")));
 const Users = Loader(lazy(() => import("../Component/Users/UserList")));
 const AddProperty = Loader(lazy(() => import("../Component/Properties/AddProperty"))); 
 const AddProject =  Loader(lazy(() => import("../Component/Projects/AddProject"))); 


function Router() {
  let element = useRoutes([
    {
      element: <AdminLayout />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: '/admin/properties', element: <Properties /> },
         { path: '/admin/projects', element: <Projects /> },
            { path: '/admin/enquiries', element: <Enquiries />},
            { path: '/admin/users',element: <Users /> },
            { path: '/admin/settings',element: <Properties /> }, 
            {path:'/admin/properties/add', element: <AddProperty />},
            {path:'/admin/properties/edit/:id', element: <AddProperty />},
            {path:'/admin/projects/add', element: <AddProject />},
            {path:'/admin/projects/edit/:id', element: <AddProject />}
      ],
    },
  ]);

  return element;
}

export default Router;
