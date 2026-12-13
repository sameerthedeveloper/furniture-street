-- Starter content: what the concept site shows today. Safe to run twice.
-- Shop details are from the shop's public Google listing (Dec 2026); photos are Unsplash stand-ins.

insert into shop_settings (id, name, name_ta, phone_display, phone_e164, address_lines, address_lines_ta, open_time, close_time, hours_label, hours_label_ta, rating_score, rating_count, rating_count_label, lat, lng, maps_url, directions_url, map_embed_url)
values (1, 'Furniture Street', 'ஃபர்னிச்சர் ஸ்ட்ரீட்', '044 2594 2591', '+914425942591', array['141, Parthasarathy Street', 'Chinnasekkadu, Manali', 'Chennai 600068']::text[], array['141, பார்த்தசாரதி தெரு', 'சின்னசேக்காடு, மணலி', 'சென்னை 600068']::text[], '10:00', '20:30', '10 AM to 8:30 PM, every day', 'தினமும் காலை 10 முதல் இரவு 8:30 வரை', 4.6, 14000, 'nearly 14,000', 13.1554899, 80.2570009, 'https://www.google.com/maps/search/?api=1&query=Furniture+Street+Manali+Chennai&query_place_id=ChIJca2UWkZlUjoRnTqRdsW0bMc', 'https://www.google.com/maps/dir/?api=1&destination=Furniture+Street+Manali+Chennai&destination_place_id=ChIJca2UWkZlUjoRnTqRdsW0bMc', 'https://maps.google.com/maps?q=13.1554899,80.2570009&z=16&output=embed')
on conflict (id) do nothing;

insert into products (slug, name, line, ask, name_ta, line_ta, ask_ta, image_url, image_alt, image_credit, image_credit_url, sort) values
  ('cots', 'Beds & king-size cots', 'Single, double and king-size cots, from simple frames to carved headboards.', 'The cot size that fits your mattress', 'கட்டில்கள் & கிங் சைஸ் கட்டில்கள்', 'சிங்கிள், டபுள், கிங் சைஸ் கட்டில்கள். எளிய வடிவம் முதல் வேலைப்பாடுள்ள தலைப்பகுதி வரை.', 'உங்கள் மெத்தைக்குப் பொருந்தும் கட்டில் அளவு', 'https://images.unsplash.com/photo-1688384452844-8364c3e2fc28?auto=format&fit=crop&q=75&w=1600', 'Double bed with a solid wood frame and headboard, made up with pillows and a quilt', 'Slaapwijsheid.nl', 'https://unsplash.com/photos/GJW6b9vim1s', 10),
  ('sofas', 'Sofa sets', 'Three-seaters, corner sets and matching chairs for the front room.', 'Number of seats and the cushion fabric', 'சோஃபா செட்கள்', 'முன் அறைக்கு மூன்று இருக்கை சோஃபாக்கள், கார்னர் செட்கள், பொருந்தும் நாற்காலிகள்.', 'இருக்கைகளின் எண்ணிக்கை, குஷன் துணி', 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&q=75&w=1600', 'Dark grey L-shaped sofa set with cushions and a matching ottoman', 'Sven Brandsma', 'https://unsplash.com/photos/GZ5cKOgeIB0', 20),
  ('sofa-beds', 'Sofa beds', 'A sofa by day that opens into a bed when relatives stay over.', 'How it opens, and the bed size when open', 'சோஃபா கம் பெட்', 'பகலில் சோஃபா. உறவினர்கள் தங்கும்போது படுக்கையாக விரியும்.', 'எப்படி விரியும், விரித்தால் படுக்கை அளவு என்ன', 'https://images.unsplash.com/photo-1787784543471-7a0ee77be322?auto=format&fit=crop&q=75&w=1600', 'Metal-frame sofa bed with a long back cushion, beside a grey sofa and a round wooden table', 'Shiv Eshwath Aadhi', 'https://unsplash.com/photos/1r0vpyFaQvs', 30),
  ('beros', 'Beros', 'Wardrobes with lockers, shelves and full-length mirrors.', 'Number of doors, the locker and the mirror', 'பீரோக்கள்', 'லாக்கர், அடுக்குகள், முழு நீளக் கண்ணாடியுடன் கூடிய பீரோக்கள்.', 'கதவுகளின் எண்ணிக்கை, லாக்கர், கண்ணாடி', 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&q=75&w=1600', 'Tall two-door wooden wardrobe with two drawers below', 'Rumman Amin', 'https://unsplash.com/photos/3fFBoEHee28', 40),
  ('dressing', 'Dressing tables', 'Mirrors, drawers and a stool to match the rest of the bedroom.', 'Mirror size and a matching stool', 'டிரெஸ்ஸிங் டேபிள்கள்', 'படுக்கையறைக்குப் பொருந்தும் கண்ணாடி, டிராயர்கள், ஸ்டூல்.', 'கண்ணாடி அளவு, பொருந்தும் ஸ்டூல்', 'https://images.unsplash.com/photo-1520783077-5c05dd1fdc99?auto=format&fit=crop&q=75&w=1600', 'Wooden dressing table with a drawer and a framed mirror', 'Alex Lopez', 'https://unsplash.com/photos/JR1ChBgzJvQ', 50)
on conflict (slug) do nothing;

insert into faqs (question, answer, question_ta, answer_ta, sort)
select * from (values
  ('When is the showroom open?', 'Every day, 10 AM to 8:30 PM. Weekday mornings are usually quieter; weekend evenings are busiest.', 'ஷோரூம் எப்போது திறந்திருக்கும்?', 'தினமும் காலை 10 முதல் இரவு 8:30 வரை. வார நாட்களின் காலை பொதுவாக அமைதியாக இருக்கும்; வார இறுதி மாலைகளில் கூட்டம் அதிகம்.', 10),
  ('Can it be delivered the same day?', 'Same-day delivery is available. Call the showroom to check for your area and the piece you choose.', 'அன்றே டெலிவரி கிடைக்குமா?', 'அன்றே டெலிவரி கிடைக்கும். உங்கள் பகுதிக்கும், நீங்கள் தேர்ந்தெடுக்கும் பொருளுக்கும் ஷோரூமை அழைத்து உறுதி செய்யுங்கள்.', 20),
  ('Do they assemble it at home?', 'Yes. Assembly is offered for pieces like cots, beros and sofa beds.', 'வீட்டில் பொருத்தித் தருவார்களா?', 'ஆம். கட்டில், பீரோ, சோஃபா கம் பெட் போன்றவற்றுக்குப் பொருத்தும் சேவை உண்டு.', 30),
  ('Can I take it home myself?', 'Yes. You can collect from the showroom, and it can be brought out to your vehicle.', 'நானே எடுத்துச் செல்லலாமா?', 'ஆம். ஷோரூமிலிருந்து நீங்களே எடுத்துச் செல்லலாம்; உங்கள் வாகனத்திற்கே கொண்டு வந்து தருவார்கள்.', 40),
  ('How can I pay?', 'Credit card, debit card, or tap-to-pay on your phone.', 'எப்படிப் பணம் செலுத்தலாம்?', 'கிரெடிட் கார்டு, டெபிட் கார்டு, அல்லது போனில் டேப் செய்து செலுத்தலாம்.', 50),
  ('Where can I see prices?', 'Prices are on the showroom floor. Call {phone} to ask about a piece before you come.', 'விலைகளை எங்கே பார்க்கலாம்?', 'விலைகள் ஷோரூமில் உள்ளன. வருவதற்கு முன் {phone} என்ற எண்ணில் அழைத்துக் கேளுங்கள்.', 60),
  ('Is this the shop''s official website?', 'No. It''s a concept design by Cogniheim. The details come from the shop''s public Google listing.', 'இது கடையின் அதிகாரப்பூர்வ இணையதளமா?', 'இல்லை. இது Cogniheim உருவாக்கிய மாதிரி வடிவமைப்பு. விவரங்கள் கடையின் பொது கூகுள் பட்டியலிலிருந்து எடுக்கப்பட்டவை.', 70)
) as v(question, answer, question_ta, answer_ta, sort)
where not exists (select 1 from faqs);

insert into common_asks (label, label_ta, sort)
select * from (values
  ('Wood and finish', 'மரம் மற்றும் ஃபினிஷ்', 10),
  ('Price, and what''s in stock today', 'விலை, இன்று இருப்பில் உள்ளவை', 20),
  ('Delivery and assembly at home', 'வீட்டிற்கு டெலிவரி, பொருத்துதல்', 30)
) as v(label, label_ta, sort)
where not exists (select 1 from common_asks);
