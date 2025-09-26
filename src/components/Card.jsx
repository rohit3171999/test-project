//import PropTypes from 'prop-types';



export default function Card({productTitle, productDescription, imageURL, altText}) {



    return (
        <div className="max-w-sm rounded-lg overflow-hidden shadow-lg bg-white m-4">
            <img className="w-full h-48 object-cover" src={imageURL} alt={altText} />
            <div className="px-6 py-4">
                <div className="font-bold text-xl mb-2 text-gray-800">{productTitle}</div>
                <p className="text-gray-700 text-base">
                    {productDescription}
                </p>
            </div>
            {/*{tags && tags.length > 0 && (*/}
            {/*    <div className="px-6 pt-4 pb-2">*/}
            {/*        {tags.map((tag) => (*/}
            {/*            <span key={tag} className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">*/}
            {/*                #{tag}*/}
            {/*            </span>*/}
            {/*        ))}*/}
            {/*    </div>*/}
            {/*)}*/}
        </div>
    );
}

// Card.propTypes = {
//     imageUrl: PropTypes.string.isRequired,
//     imageAlt: PropTypes.string,
//     title: PropTypes.string.isRequired,
//     description: PropTypes.string.isRequired,
//     tags: PropTypes.arrayOf(PropTypes.string)
// };