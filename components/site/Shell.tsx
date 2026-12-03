import Banner from "./Banner"; import Nav from "./Nav"; import Footer from "./Footer";
export default function Shell({ children, banner = false }: { children: React.ReactNode; banner?: boolean }) {
  return (<>{banner && <Banner />}<Nav /><main>{children}</main><Footer /></>);
}
