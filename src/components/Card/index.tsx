import { Card as AntCard } from "antd";
import CreateNewCard from "./components/CreateNewView";
type CardProps = {
  createNewView?: boolean;
};
const Card = ({ createNewView }: CardProps) => {
  if (createNewView) return <CreateNewCard />;

  return <AntCard>Card Component</AntCard>;
};

export default Card;
