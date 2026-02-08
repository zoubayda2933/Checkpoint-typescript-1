// Import React and its types
import type { JSX } from "react";


interface GreetingProps {
  name: string;
}
const Greeting: React.FC<GreetingProps> = ({ name }): JSX.Element => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
