
interface ContainerProps {
    children: React.ReactNode;
    className?: string;
  }
  
const Container = ({ children, className = "" }: ContainerProps) => {
    return (
        <div className={`cursor-pointer overflow-hidden rounded-[24px] bg-[#fffdf9] shadow-card transition-all duration-300 ${className}`}>
            {children}
        </div>
    )
}

export {
    Container,
}