const NotFound = () => (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="text-muted-foreground">Page not found</p>
        <a href="/" className="mt-4 text-primary hover:underline">Go Home</a>
    </div>
);
export default NotFound;
