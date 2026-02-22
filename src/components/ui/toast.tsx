const Toast = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
const ToastAction = ({ children }: { children?: React.ReactNode }) => <button>{children}</button>;
const ToastClose = () => <button>×</button>;
const ToastDescription = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
const ToastProvider = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
const ToastTitle = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
const ToastViewport = () => <div />;

export { Toast, ToastAction, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport };
