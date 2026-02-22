type BtnProps = {
    btnText: string;
  };
  
  function Btn({ btnText }: BtnProps) {
    return (
 
    <button className="cursor-pointer px-8 py-2 rounded-lg text-white font-normal 
  bg-gradient-to-r from-[#091e2f] to-[#E69500] 
  hover:scale-105 active:scale-95 
  transition-all duration-500 ease-in-out shadow-md">
 {btnText}
</button>
    );
  }
  
  export default Btn;
  