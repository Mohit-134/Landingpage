
const Section1 = () => {
    return (
        <div className="w-screen max-w-screen overflow-hidden mb-24 min-w-[425px]" >
            <header className="bg-[#eeeeee] w-full h-[100px] flex items-center  ">
                <img className="h-[70%] m-auto" src="./logo.webp" alt="" />
            </header>
            <div className="w-full bg-[url(./section1_bg.webp)] bg-contain bg-top h-fit mb-28  bg-no-repeat" >
                <section className=" bg-gray-10  max-w-[1000px] mx-auto xl:grid grid-cols-3">
                    <div className="relative min-h-full h-[100vh] max-h-[1100px] max-w-[670px]  col-span-2 m-auto">
                        <img className="m-auto h-full max-h-[100vh] sm:w-[90%] w-full" src="./section1_benefits.webp" alt="" />
                        <img className="h-[30%] md:h-[40%]  absolute md:top-[40%] lg:top-[40%] xl:top-[32%] top-[50%] 2xl:top-[40%] "  src="./product.webp" alt="" />
                         <p className="text-2xl text-center tracking-wider  mt-2 ">Size Does Matter ! Laboratory Formulated For Size & Stamina</p>
                    </div>

                    <div className="xl:col-span-1 sm:col-span-1 min-w-[70px] hidden xl:block">
                         <div className=" relative ">
                         <img src="./section1_seal.webp " className="mb-2 ml-4" alt="" />
                    <img src="./section1_arrow.webp" className=" absolute top-[30%] right-[20%] " alt=""/>                     
                    </div>
                            <div className="bg-white   border-2 rounded-xl  " style={{ borderColor: '#0699ee' }}>
                        <header className="text-white text-4xl font-light text-center  p-6 bg-[#0699EE]">Where do we send your order ?</header>
                        <div className="flex flex-col p-4 gap-2" >
                            <input className="p-3 border border-gray-300 rounded-lg" type="text" placeholder="first name*" />
                            <input className="p-3 border border-gray-300 rounded-lg" type="text" placeholder="last name*" />
                            <input className="p-3 border border-gray-300 rounded-lg" type="email" placeholder="Email*" />
                            <input className="p-3 border border-gray-300 rounded-lg" type="number" placeholder="Phone Number*" />
                            <input className="p-3 border border-gray-300 rounded-lg" type="number" placeholder="APT/Unit*" />
                            <input className="p-3 border border-gray-300 rounded-lg" type="City" placeholder="City*" />
                            <input className="p-3 border border-gray-300 rounded-lg" type="text" placeholder="Country*" />
                            <input className="p-3 border border-gray-300 rounded-lg" type="text" placeholder="Select State*" />
                            <input className="p-3 border border-gray-300 rounded-lg" type="number" placeholder="Zip Code*" />
                        </div>
                       
                        <div className="flex flex-col gap-2 text-center  mb-10">
                            <button className="w-full "> <img className=" m-auto" src="./rush_button.webp" alt="" />
                            </button>
                            <p className="text-xs text-gray-400">256 bit secure form</p>
                            <img  className=    " " src="section1_seal2.webp" alt="" />
                        </div>
                    </div>

                    </div>

                
                </section>
                <div className="w-full m-auto  text-center h-[50px] absoulte fixed bottom-1 block xl:hidden" >
                        <button className="rounded-lg bg-[#ff6600] p-2 h-full m-auto text-center flex items-center justify-center w-[90%] text-white font-bold"> Rush My Order Now</button>
                    </div>
            </div>
        </div>
    )
}
``
export default Section1

