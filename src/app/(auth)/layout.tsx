import AuthLayout from "@/components/auth/auth-layout";

const Layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return <AuthLayout>{children}</AuthLayout>;
};

export default Layout;
