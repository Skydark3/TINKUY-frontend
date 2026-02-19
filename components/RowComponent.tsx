import Image from 'next/image';

interface RowComponentProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  isVisible?: boolean;
  showSeparator?: boolean;
  iconSizes?: {
    mobile: { width: number; height: number };
    desktop: { width: number; height: number };
  };
  extraIconClass?: string;
}

export const RowComponent = ({
  title,
  icon,
  children,
  isVisible = true,
  showSeparator = false,
  iconSizes = {
    mobile: { width: 0, height: 0 },
    desktop: { width: 0, height: 0 },
  },
  extraIconClass = '',
}: RowComponentProps) => {
  return (
    <div className="grid min-h-[300px] w-full grid-cols-[110px_1fr] sm:grid-cols-[160px_1fr] md:grid-cols-[273px_1fr] lg:grid-cols-[348px_1fr]">
      {/* Panel izquierdo */}
      <aside
        className={`relative flex size-full flex-col bg-tinkuyPrimary px-2 py-6 text-white md:px-4 md:py-10 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="flex grow flex-col items-center justify-center text-center">
          <h3 className="text-[32px] font-medium sm:text-[48px] md:text-[56px] lg:text-[64px]">
            {title}
          </h3>
          <div
            className={`transition-transform duration-300 hover:scale-105 hover:drop-shadow-lg ${extraIconClass}`}
          >
            <Image
              src={icon}
              alt={`${title} Icon`}
              width={iconSizes.desktop.width}
              height={iconSizes.desktop.height}
              // eslint-disable-next-line tailwindcss/no-custom-classname
              className={`w-[${iconSizes.mobile.width}px] h-[${iconSizes.mobile.height}px] md:w-[${iconSizes.desktop.width}px] md:h-[${iconSizes.desktop.height}px] ${extraIconClass} transition-transform duration-300 hover:scale-105 hover:drop-shadow-lg`}
              priority
            />
          </div>
        </div>

        {/* Separador alineado al fondo */}
        {showSeparator && (
          <div className="absolute bottom-0 left-1/2 h-px w-[60px] -translate-x-1/2 bg-white sm:w-[120px] md:w-[177px] lg:w-[228px]" />
        )}
      </aside>

      {/* Panel derecho */}
      <div className="relative flex h-full flex-col justify-between px-6 py-10">
        <div>{children}</div>
        {showSeparator && (
          <div className="absolute bottom-0 left-1/2 h-px w-[250px] -translate-x-1/2 bg-black sm:w-[400px] md:w-[650px] lg:w-[1200px]" />
        )}
      </div>
    </div>
  );
};
