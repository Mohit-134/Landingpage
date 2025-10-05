import { useEffect, useState } from "react";
import { WIRELESS_CONTENT, TERMS_CONTENT, PRIVACY_CONTENT } from '../constants/modal';
const Section8 = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState('');


    const handleOpenModal = (type: string) => {
        if (type === 'terms') {
            setModalContent(TERMS_CONTENT);
        } else if (type === 'privacy') {
            setModalContent(PRIVACY_CONTENT);
        } else if (type === 'wireless') {
            setModalContent(WIRELESS_CONTENT);
        }
        setIsModalOpen(true);
    };

    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isModalOpen]);

    const Modal = ({ content, onClose }: any) => (
        <div className="fixed inset-0 z-50 flex justify-center items-center text-start">
            <div className="bg-white max-h-[90vh] overflow-y-auto p-6 rounded-md max-w-xl w-full relative">
                <button
                    className="absolute top-1 left-[95%] text-red-500 font-bold text-xl"
                    onClick={onClose}
                >
                    ✕
                </button>
                <p
                    className="text-sm border-1 p-4 text-gray-900 whitespace-pre-line leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: content }}
                />
            </div>
        </div>
    );

    return (
        <div className="mt-10 min-w-[375px] ">
            <section >
                <div className="bg-[url(./section8_bg.webp)]  bg-contain flex flex-row-reverse bg-no-repeat lg:px-20 h-[150vh]">
                    <img className="h-[800px]  mt-20" src="./section8_img.webp" alt="" />
                </div>
                <div className="w-[100%] mx-auto -mt-96 flex justify-center">
                    <img src="./footer.webp" alt="" />
                </div>
                <div className="max-w-[450px] w-full m-auto mt-16">
                    <ul className="text-[#235272]  font-bold flex w-full justify-around">
                        <li className="cursor-pointer" onClick={() => handleOpenModal('terms')}>
                            Terms & Conditions
                        </li>
                        <li className="cursor-pointer" onClick={() => handleOpenModal('privacy')}>
                            Privacy Policy
                        </li>
                        <li className="cursor-pointer" onClick={() => handleOpenModal('wireless')}>
                            Wireless Policy
                        </li>
                    </ul>

                </div>
                <p className="text-[#303030] max-w-[1300px] mx-auto my-10 text-center">Notice: The products and information found on this site are not intended to replace professional medical advice or treatment. These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure or prevent any disease. Individual results may vary.</p>

               <p className="text-[#303030] max-w-[1300px] mx-auto my-10 text-center">© 2025 ereVil Maxi. All Rights Reserved.</p>
            </section>


            {isModalOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black opacity-30 z-40"
                        onClick={() => setIsModalOpen(false)}
                    />
                    <Modal className="p-4" content={modalContent} onClose={() => setIsModalOpen(false)} />
                </>
            )}
        </div>
    )
}

export default Section8
