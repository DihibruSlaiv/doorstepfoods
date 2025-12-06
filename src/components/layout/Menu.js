import Image from "next/image";

export default function Menu() {
    return (
        <div className="bg-gray-200 p-4 rounded-lg text-center
         hover:bg-white transition-all hover:shadow-md hover: shadow-black/25">
            <div className="text-center">
                <Image src="/pizza.png" alt="pizza" width={120}
                    height={120} className="mx-auto max-h-24 max-w-24 block" />
                </div>    
                <h4 className="font-semibold my-3">
                        Pepperoni Pizza
                    </h4>
                    <p className="text-gray-500 text-sm">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. 
                    </p>
                    <button className="bg-primary text-white rounded-full 
                    px-8 py-2 mt-4">
                        Add to cart $12
                    </button>
               </div>
    );
}

