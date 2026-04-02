import React from 'react'

const Footer = () => {
  return (
    <div className='row myfooter mt-5'>
        <div class="col-md-4 justify-content-center">
          <h5>Stay Connected</h5>

          <a href="https://www.facebook.com">
            <img src="images/fb.png" alt="Facebook" />
          </a>

          <a href="https://www.instagram.com">
            <img src="images/in.png" alt="Instagram" />
          </a>

          <a href="https://www.x.com">
            <img src="images/x.png" alt="X (Twitter)" />
          </a>

          <p>Stay connected with us or find us on Instagram, Facebook and Telegram</p>
        </div>
        <footer className="text-light bg-dark p-2 text-center">
            <h5>Developed by Krubs.&copy; 1996. All rights reserved</h5>
        </footer>


    </div>
  )
}

export default Footer