const Section6 = () => {
    return (
        <div className="min-w-[375px] overflow-clip h-fit">
            <section>
                <div className='bg-[url(./section6_bg.webp)] min-h-screen bg-no-repeat bg-cover bg-center flex flex-col justify-center items-center text-center px-4'>
                    <p className='text-white font-extrabold text-4xl sm:text-5xl md:text-6xl break-words'>
                        POWERFUL
                    </p>
                    <p className='text-black font-extrabold text-6xl sm:text-7xl md:text-8xl lg:text-9xl my-2 break-words'>
                        NATURAL
                    </p>
                    <p className='text-white font-extrabold text-4xl sm:text-5xl md:text-6xl break-words'>
                        PROVEN SAFE
                    </p>
                </div>

                <div className="w-full lg:w-[80%] h-fit m-auto lg:grid grid-cols-3 gap-4 -mt-10">
                    <div className="col-span-2 flex flex-col gap-6 justify-center p-4 ">
                        <p className="text-4xl text-[#ff6600] font-bold">EXPERT FORMULATION</p>
                        <p className="font-bold">EreVil MAXI Male Enhancement Tablets are specially crafted to enhance your sexual performance, supporting stronger, longer-lasting erections for increased confidence in intimate moments.
                        </p>
                        <p className="text-[#303030]">This expertly formulated blend of natural ingredients works synergistically to improve circulation and help you maintain firm, lasting erections, giving you the stamina you deserve.</p>
                        <p className="text-[#303030]">EreVil MAXI Male Enhancement Tablets! Remember the name because it’s designed to boost your sexual performance and keep you feeling confident and revitalized!</p>

                        <p className="text-4xl text-[#ff6600] font-bold">TIPS FOR SUCCESS</p>
                        <p>You can continue feeling average and lack confidence in intimate moments, </p>
                        <p className="font-bold">OR</p>
                        <p className="text-[#303030]">✔  Spend just 30 seconds a day and take EreVil MAXI Male Enhancement Tablets.</p>
                        <p className="text-[#303030]">✔ Start enjoying enhanced sexual stamina, satisfying your partner like never before and keeping the passion alive!</p>
                    </div>

                    <div className="col-span-1 flex flex-col justify-center items-center p-10 text-center gap-4 mb-16">
                        <img className="h-96" src="product.webp" alt="" />
                        <p className="text-[#303030]">ereVil Maxi Male Enhancement Tablets is a daily supplement.

                        </p>
                    </div>
                </div>
                <div className=" w-[100%] text-center -mt-0">
                    <button className='bg-[#ff6600] py-4 px-6 rounded-xl text-white font-bold text-3xl'> ORDER NOW! </button>
                </div>
            </section>
        </div>
    )
}

export default Section6
