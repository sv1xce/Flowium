import ContentSection from "./ContentSection";
function EngagementSection() { 
    return (
      <ContentSection
        title={
          <>
            Boost Engagement
            <br />
            This Spooky Season
          </>
        } showButton={true} buttonText="Read Full Blog Post" buttonHref="#"
      >
        <p>Don't miss this opportunity to elevate your Halloween marketing.</p>
        <p>
          Uncover our collection of email marketing insights and watch your
          engagement grow!
        </p>
      </ContentSection>
    );
}
export default EngagementSection;