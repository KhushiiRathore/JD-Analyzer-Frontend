import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import DashboardLayout from "./DashboardLayout";
import MySkills from "./MySkills";

const SkillsPage = () => {
    const { user } = useContext(UserContext);
    const hasSkills = user?.skills?.length > 0;

    if (hasSkills) {
        return (
            <DashboardLayout>
                <MySkills mode="settings" />
            </DashboardLayout>
        );
    }

    return <MySkills mode="onboarding" />;
};

export default SkillsPage;