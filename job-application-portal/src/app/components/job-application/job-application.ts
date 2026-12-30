
import { Component, OnInit } from '@angular/core';

import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import { ApplicationService } from '../../services/application';

import { nameValidator } from '../../validators/name.validator';
import { emailDomainValidator } from '../../validators/email-domain.validator';
import { passwordStrengthValidator } from '../../validators/password-strength.validator';
import { passwordMatchValidator } from '../../validators/password-match.validator';
import { minimumAgeValidator } from '../../validators/age.validator';
import { usernameValidator } from '../../validators/username.validator';

@Component({
  selector: 'app-job-application',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './job-application.html',
  styleUrl: './job-application.css'
})
export class JobApplication implements OnInit {

  applicationForm: FormGroup;

  submitted = false;
  successMessage = '';
  submittedId: number | null = null;

  currentYear = new Date().getFullYear();

  qualifications = [
    'B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'
  ];

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  proficiencyLevels = [
    'Beginner', 'Intermediate', 'Advanced'
  ];

  constructor(
    private fb: FormBuilder,
    private applicationService: ApplicationService
  ) {

    this.applicationForm = this.fb.group({

      personalInformation: this.fb.group({

        fullName: ['', [
          Validators.required,
          Validators.minLength(3),
          nameValidator()
        ]],

        email: ['', [
          Validators.required,
          Validators.email,
          emailDomainValidator([
            'gmail.com',
            'outlook.com',
            'yahoo.com'
          ])
        ]],

        phoneNumber: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]],

        dateOfBirth: ['', [
          Validators.required,
          minimumAgeValidator(18)
        ]],

        gender: ['', Validators.required],

        address: ['', [
          Validators.required,
          Validators.minLength(10)
        ]],

        city: ['', Validators.required],

        pinCode: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{6}$/)
        ]]

      }),

      educationalInformation: this.fb.group({

        qualification: ['', Validators.required],

        specialization: ['', Validators.required],

        collegeName: ['', Validators.required],

        graduationYear: ['', [
          Validators.required,
          Validators.min(1900),
          Validators.max(this.currentYear)
        ]],

        percentage: ['', [
          Validators.required,
          Validators.min(0),
          Validators.max(100)
        ]]

      }),

      professionalInformation: this.fb.group({

        jobRole: ['', Validators.required],

        experienceType: ['Fresher', Validators.required],

        yearsOfExperience: [''],

        previousCompany: [''],

        expectedSalary: ['', [
          Validators.required,
          Validators.min(15000)
        ]],

        preferredLocation: ['', Validators.required],

        noticePeriod: ['']

      }),

      accountInformation: this.fb.group({

        username: ['', [
          Validators.required,
          Validators.minLength(5),
          usernameValidator()
        ]],

        password: ['', [
          Validators.required,
          passwordStrengthValidator()
        ]],

        confirmPassword: ['', Validators.required],

        termsAccepted: [false, Validators.requiredTrue]

      }, {
        validators: passwordMatchValidator()
      }),

      skills: this.fb.array([
        this.createSkill()
      ], {
        validators: [this.duplicateSkillsValidator]
      }),

      projects: this.fb.array([])

    });

  }

  ngOnInit(): void {
    this.watchExperienceType();
  }

  // Get nested form groups
  get personalInformation(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  get educationalInformation(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  get professionalInformation(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  get accountInformation(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  // Get FormArrays
  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  // Create one skill group
  createSkill(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      proficiencyLevel: ['', Validators.required]
    });
  }

  // Create one project group
  createProject(): FormGroup {
    return this.fb.group({

      projectTitle: ['', Validators.required],

      technologiesUsed: ['', Validators.required],

      projectDescription: ['', [
        Validators.required,
        Validators.minLength(20)
      ]],

      githubUrl: ['', Validators.pattern(
        /^https?:\/\/.+\..+/
      )]

    });
  }

  // Add skill
  addSkill(): void {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }
  }

  // Remove skill
  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  // Add project
  addProject(): void {
    this.projects.push(this.createProject());
  }

  // Remove project
  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  // Prevent duplicate skill names
  duplicateSkillsValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const skills = control as FormArray;

    const names = skills.controls
      .map(skill =>
        skill.get('skillName')?.value?.trim().toLowerCase()
      )
      .filter(name => name);

    return new Set(names).size !== names.length
      ? { duplicateSkills: true }
      : null;
  }

  // Conditional validation
  watchExperienceType(): void {

    const experienceControl =
      this.professionalInformation.get('experienceType');

    experienceControl?.valueChanges.subscribe(value => {

      const years =
        this.professionalInformation.get('yearsOfExperience');

      const company =
        this.professionalInformation.get('previousCompany');

      const notice =
        this.professionalInformation.get('noticePeriod');

      if (value === 'Experienced') {

        years?.setValidators([
          Validators.required,
          Validators.min(0.1)
        ]);

        company?.setValidators([
          Validators.required
        ]);

        notice?.setValidators([
          Validators.required
        ]);

      } else {

        years?.clearValidators();
        company?.clearValidators();
        notice?.clearValidators();

        years?.reset('');
        company?.reset('');
        notice?.reset('');

      }

      years?.updateValueAndValidity();
      company?.updateValueAndValidity();
      notice?.updateValueAndValidity();

    });

  }

  // Demonstrate setValue()
  populateSampleApplication(): void {

    this.applicationForm.patchValue({

      personalInformation: {
        fullName: 'Ravi Kumar',
        email: 'ravi@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '2000-05-10',
        gender: 'Male',
        address: 'Vijayawada Andhra Pradesh',
        city: 'Vijayawada',
        pinCode: '520001'
      },

      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        collegeName: 'ABC Engineering College',
        graduationYear: this.currentYear,
        percentage: 85
      },

      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Fresher',
        expectedSalary: 25000,
        preferredLocation: 'Hyderabad'
      },

      accountInformation: {
        username: 'ravi123',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        termsAccepted: true
      }

    });

    this.skills.clear();
    this.skills.push(this.fb.group({
      skillName: ['Angular', Validators.required],
      proficiencyLevel: ['Intermediate', Validators.required]
    }));

  }

  // Demonstrate patchValue()
  updatePersonalInformation(): void {

    this.personalInformation.patchValue({
      city: 'Hyderabad',
      address: 'Hyderabad Telangana'
    });

  }

  // Submit application
  submitApplication(): void {

    this.applicationForm.markAllAsTouched();

    if (this.applicationForm.invalid) {
      this.successMessage = '';
      return;
    }

    const formData = this.applicationForm.getRawValue();

    this.submittedId =
      this.applicationService.addApplication(formData);

    this.submitted = true;

    this.successMessage =
      'Your job application has been submitted successfully!';

    this.applicationForm.reset();

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.professionalInformation.patchValue({
      experienceType: 'Fresher'
    });

  }

  // Reset form
  resetForm(): void {

    this.applicationForm.reset();

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.professionalInformation.patchValue({
      experienceType: 'Fresher'
    });

    this.submitted = false;
    this.successMessage = '';
    this.submittedId = null;

  }

}
