import { Button } from "antd";

const CreateNewCard = () => {
    return (
        <Button
            type="primary"
            block={true}
            size="large"
            className="cursor-pointer"
        >
            Create your next memorable event
        </Button>
    );
};

export default CreateNewCard;
