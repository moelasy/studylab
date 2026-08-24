-- ============================================
-- بيانات تجريبية — شغّلها بعد schema.sql
-- مادة بيوتكنولوجي أساسية للتجربة
-- ============================================

insert into public.subjects (name, slug) values
  ('التقنية الحيوية', 'biotech'),
  ('علم الوراثة النباتي', 'plant-genetics')
returning id, slug;

-- انسخ الـ id بتاع 'biotech' من النتيجة اللي فوق وحطه هنا بدل YOUR-SUBJECT-ID
-- أو استخدم subquery زي تحت (أسهل، مش محتاج تعدل حاجة):

insert into public.questions (subject_id, question_text, choices, correct_index, explanation)
select id, 'إيه هي الأداة الأكتر استخداماً في تعديل الجينات حاليًا؟',
  '["CRISPR-Cas9", "PCR", "Gel Electrophoresis", "ELISA"]'::jsonb, 0,
  'CRISPR-Cas9 أداة تعديل جيني دقيقة وسريعة مقارنة بالتقنيات الأقدم.'
from public.subjects where slug = 'biotech';

insert into public.questions (subject_id, question_text, choices, correct_index, explanation)
select id, 'تقنية PCR بتُستخدم أساسًا في إيه؟',
  '["مضاعفة (تكثير) قطعة DNA معينة", "فصل البروتينات", "زراعة الأنسجة", "قياس تركيز السكر"]'::jsonb, 0,
  'PCR (تفاعل البوليميراز المتسلسل) بيضاعف عدد نسخ قطعة DNA محددة ملايين المرات.'
from public.subjects where slug = 'biotech';

insert into public.questions (subject_id, question_text, choices, correct_index, explanation)
select id, 'أي من دول مثال على إنزيم "قص" الـ DNA؟',
  '["إنزيمات القطع المحدود (Restriction Enzymes)", "الأميليز", "الليباز", "البيبسين"]'::jsonb, 0,
  'إنزيمات القطع المحدود بتقطع الـ DNA عند تتابعات محددة، وأساسية في الهندسة الوراثية.'
from public.subjects where slug = 'biotech';

insert into public.flashcards (subject_id, front_text, back_text)
select id, 'CRISPR-Cas9', 'نظام تعديل جيني مأخوذ من آلية دفاع بكتيرية، بيسمح بقص وتعديل تتابعات DNA محددة بدقة.'
from public.subjects where slug = 'biotech';

insert into public.flashcards (subject_id, front_text, back_text)
select id, 'Restriction Enzyme', 'إنزيم بيقطع الـ DNA عند تتابع نيوكليوتيدات معين، بيُستخدم في الاستنساخ الجيني.'
from public.subjects where slug = 'biotech';

insert into public.flashcards (subject_id, front_text, back_text)
select id, 'Vector (ناقل جيني)', 'جزيء DNA (زي البلازميد) بيُستخدم لنقل مادة وراثية غريبة جوه خلية مضيفة.'
from public.subjects where slug = 'biotech';
