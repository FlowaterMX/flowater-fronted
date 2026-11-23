interface PageContainerProps {
    children: React.ReactNode;
}

function PageContainer({ children }: PageContainerProps) {
    return (
        <div className="mx-auto w-full max-w-[90%] px-4 sm:px-6 lg:px-8">
            {children}
        </div>
    );
}

export default PageContainer;