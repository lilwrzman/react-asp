type Props = { message: string };

const HomePage = ({ message }: Props) => {
  return <div className="font-medium text-2xl text-red-500">{message}</div>;
};

export default HomePage;
