import InfoPopup from '@/app/components/InfoPopup';
import Image from 'next/image'
import Link from 'next/link'

const unsecuredCreditCards = [
    {
        id: "idfc-wow-fd-card",
        title: "IDFC WOW FD Credit Card",
        logo: "/cards/idfc-wow-fd-card.png",
        sub_title: "Fixed deposit-backed IDFC FIRST WOW! credit card with zero joining fee and instant virtual issuance.",
        main_benefits: ["FD Backed", "Zero Joining Fee", "Credit Builder"],
        joiningFee: "0",
        renewalFees: "0",
        applyUrl: "https://trackingv3.linkredirect.in/visitretailer/2565?id=742535&shareid=wntdMca",
    },
    {
        id: "sbm-zet-fd-card",
        title: "SBM Zet FD Credit Card",
        logo: "/cards/sbm-zet-fd-card.png",
        sub_title: "Secured FD credit card powered by SBM Bank & ZET to build your credit score effortlessly.",
        main_benefits: ["UPI Enabled", "Lifetime Free", "FD Interest"],
        joiningFee: "0",
        renewalFees: "0",
        applyUrl: "https://trackingv3.linkredirect.in/visitretailer/3015?id=742535&shareid=3OhUQTK",
    },
];

async function CreditCard() {
    const response = await fetch(
        "https://leadapi.banksathi.com/api/leadapi/getProductByCategory?productCategoryId=3",
        {
            method: "GET",
            headers: {
                H: "ZXhpTFpEWk5SYVZaREQ5V29lS1FEdUNMWEVOU0psVnpTc0xiZVExT1ZWRT0=",
            },
        }
    );

    const personalLoanFeatures = await response.json();

    return (
        <main className="mx-auto max-w-5xl px-6 pb-16 pt-28">
            <header className="text-center">
                <h1 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                    Credit Card
                </h1>
                <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-700">
                    Explore credit card options and learn what to consider before
                    applying.
                </p>
            </header>

            <section
                aria-label="Credit card features"
                className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
                {personalLoanFeatures?.data?.catProducts?.cardData?.map((feature) => (
                    <article
                        key={feature.title}
                        className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
                    >
                        <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-blue-50 p-3">
                            <Image
                                src={feature?.logo}
                                alt=""
                                width={100}
                                height={100}
                                className="h-full w-full object-contain"
                            />
                        </div>
                        <h2 className="mt-4 text-lg font-bold text-slate-900">
                            {feature?.title}
                        </h2>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
                            {feature?.main_benefits?.map((benefit, index) => (
                                <li
                                    key={index}
                                    className="mt-2 leading-7 text-center text-slate-700 bg-gray-200 rounded-md p-1 text-sm "
                                >
                                    {benefit}
                                </li>
                            ))}
                        </ul>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 rounded-md text-center bg-gray-300">
                            {/* First Column */}
                            <div className="border-r border-gray-400 pr-4">
                                <p className="text-sm font-bold text-slate-900">Renewal Fee</p>
                                <p className="text-lg font-bold text-slate-900">₹{feature?.joiningFee}</p>
                            </div>

                            {/* Second Column */}
                            <div >
                                <p className="text-sm font-bold text-slate-900">Joining Fee</p>
                                <p className="text-lg font-bold text-slate-900">₹{feature?.renewalFees}</p>
                            </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                            <Link
                                href={`https://leads.banksathi.com/?h=${feature?.applyKey}`}
                                className="inline-flex rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Apply Now
                            </Link>
                            <InfoPopup benefit={feature} />

                        </div>
                    </article>
                ))}
            </section>

            <section
                id="unsecured-credit-cards"
                aria-label="Unsecured credit cards"
                className="scroll-mt-28 pt-14"
            >
                <div className="text-center">
                    <h2 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                        Unsecured Credit Cards
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-700">
                        Explore unsecured credit card options tailored to your spending and credit profile.
                    </p>
                </div>

                {unsecuredCreditCards.length > 0 ? (
                    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {unsecuredCreditCards.map((card, idx) => {
                            const applyHref =
                                card?.applyUrl ||
                                (card?.applyKey
                                    ? `https://leads.banksathi.com/?h=${card.applyKey}`
                                    : '#');

                            return (
                                <article
                                    key={card?.id || card?.title || idx}
                                    className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
                                >
                                    <Link href={applyHref} className="group block">
                                        {card?.logo && (
                                            <div className="aspect-video w-full overflow-hidden rounded-xl bg-blue-50">
                                                <img
                                                    src={card.logo}
                                                    alt={card?.title || ''}
                                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>
                                        )}
                                        <h3 className="mt-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                                            {card?.title}
                                        </h3>
                                    </Link>
                                    {card?.sub_title && (
                                        <p className="mt-2 leading-7 text-slate-700">
                                            {card.sub_title}
                                        </p>
                                    )}
                                    {Array.isArray(card?.main_benefits) && card.main_benefits.length > 0 && (
                                        <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                            {card.main_benefits.map((benefit, index) => (
                                                <li
                                                    key={index}
                                                    className="rounded-md bg-gray-200 p-1 text-center text-sm leading-7 text-slate-700"
                                                >
                                                    {benefit}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    {(card?.joiningFee !== undefined || card?.renewalFees !== undefined) && (
                                        <div className="my-4 grid grid-cols-1 gap-4 rounded-md bg-gray-300 p-3 text-center sm:grid-cols-2">
                                            <div className="border-gray-400 sm:border-r sm:pr-4">
                                                <p className="text-sm font-bold text-slate-900">Joining Fee</p>
                                                <p className="text-lg font-bold text-slate-900">
                                                    ₹{card?.joiningFee ?? '0'}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">Renewal Fee</p>
                                                <p className="text-lg font-bold text-slate-900">
                                                    ₹{card?.renewalFees ?? '0'}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                        <Link
                                            href={applyHref}
                                            className="inline-flex rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                                        >
                                            Apply Now
                                        </Link>
                                        {Array.isArray(card?.productDetails) && card.productDetails.length > 0 && (
                                            <InfoPopup benefit={card} />
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
                        Unsecured credit card options will appear here once added.
                    </div>
                )}
            </section>

            <section id="personal-loan-details" className="scroll-mt-28 pt-12">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    About Credit Cards
                </h2>
                <p className="mt-4 leading-7 text-slate-700">
                    A credit card is a payment card that allows you to borrow money to make purchases. Before applying, review the interest rate,
                    fees, repayment schedule, and total amount payable. Eligibility,
                    approval, and card terms depend on the issuer and your application.
                </p>
            </section>
        </main>
    )
}

export default CreditCard;
