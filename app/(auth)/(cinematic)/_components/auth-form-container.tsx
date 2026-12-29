import type { ReactNode } from "react";

type AuthFormContainerProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthFormContainer({ title, subtitle, children, footer }: AuthFormContainerProps) {
  return (
    <div className="cbk-form">
      <div>
        <h1 className="text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F7FA] lg:text-[38px]">
          {title}
        </h1>
        <p className="mt-2 text-[15px] leading-[1.5] text-[#A1A8B8] lg:mt-2.5">{subtitle}</p>
      </div>

      {children}

      {footer && (
        <p className="mt-5 text-center text-[15px] leading-[1.5] text-[#A1A8B8] lg:mt-6">{footer}</p>
      )}
    </div>
  );
}
