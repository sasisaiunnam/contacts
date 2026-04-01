import './index.css';

const ContactItem = (props) =>{
    const {contactDetails, isFavouriteId} = props;
    const {id, name, number, isFavourite} = contactDetails;
    const favourite = isFavourite ? 
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC1fQydEVzTjkWVPszNhT8PfOvYCtR2vvb5g&s' :
     'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdTWpQPp8dm18-_DWzu9z6Z8yKAI-ZvR0aw&s';

     const onDelete = ()=>{
        isFavouriteId(id)
     }
    return(
        <li className="table-row">
            <div className="table-cell">
                <p className="mobile-no-value">{name}</p>
            </div>
            <hr className="separator"/>
            <div className='table-cell'>
                <p className="mobile-no-value">{number}</p>
                <button type="button" className="favourite-icon-container"
                onClick={onDelete}>
                    <img src={favourite} alt="star"
                    className='favourite-icon'/>
                </button>
            </div>
        </li>
    )
}

export default ContactItem;