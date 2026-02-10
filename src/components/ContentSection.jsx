function ContentSection(
  title,
  children,
  className = "",
  showButton = false,
  buttonText = "",
  buttonHref = "",
) {
    return <section className={`container ${className}` .trim}>
    {title && <h3 className="work-sans work-sans-bold">{title}</h3>}
        {children}
        {showButton && (
          <a className="btn work-sans work-sans-medium" href={buttonHref}>
            {buttonText}
          </a>
        )}
    </section>;
}
 
export default ContentSection;